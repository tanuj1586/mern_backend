import { Injectable, UnauthorizedException, ConflictException, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { User, UserDocument } from 'src/schema/user.schema';
import { CreateUserDto } from 'src/dto/create-user-dto';
import { LoginUserDto } from 'src/dto/login-user-dto';
import { MailService } from 'src/service/mail.service';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private jwtService: JwtService,
    private mailService: MailService
  ) {}

  async register(createUserDto: CreateUserDto) {
    const { email, password } = createUserDto;

    if (!password || typeof password !== 'string') {
      throw new Error('Password must be a string');
    }

    const existingUser = await this.userModel.findOne({ email });
    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new this.userModel({ email, password: hashedPassword });
    await newUser.save();

   // Generate verification token
    const payload = { email: newUser.email };
    const token = this.jwtService.sign(payload, { expiresIn: '1d' });

    // Send verification email
    await this.mailService.sendVerificationEmail(email, token);

    return { message: 'User registered. Please check your email to verify your account.' };
    //  return { message: 'User registered.' };
  }

   async verifyEmail(token: string) {
    try {
      const payload = this.jwtService.verify(token);
      const user = await this.userModel.findOne({ email: payload.email });
      if (!user) throw new NotFoundException('User not found');

      user.is_email_verified = true;
      await user.save();

      return { message: 'Email verified successfully' };
    } catch (err) {
      throw new BadRequestException('Invalid or expired token');
    }
  }

  async login(loginUserDto: LoginUserDto) {
    const { email, password } = loginUserDto;

    const user = await this.userModel.findOne({ email });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

     // Check if email is verified
      if (!user.is_email_verified) {
        throw new UnauthorizedException(
          'Your email is not verified. Please verify your email before logging in.'
        );
      }

    // Generate JWT token
    const payload = { email: user.email, sub: user._id };
    const token = this.jwtService.sign(payload);

    return { message: 'Login successful', token };
  }
}
