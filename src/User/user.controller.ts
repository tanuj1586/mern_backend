import { Body, Controller, Get, Post, Query, Request, Res, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from 'src/dto/create-user-dto';
import { LoginUserDto } from 'src/dto/login-user-dto';
import { AuthGuard } from '@nestjs/passport';
import { Response } from 'express'; // ✅ Make sure this is from 'express'

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('register')
  async register(@Body() createUserDto: CreateUserDto) {3
    return this.userService.register(createUserDto);
  }

  @Get('verify-email')
  async verifyEmail(@Query('token') token: string, @Res({ passthrough: true }) res
) {
    try {
      await this.userService.verifyEmail(token);

      // ✅ Redirect to Next.js frontend with success message
      return res.redirect(`http://localhost:3000/verify-email-success?message=Email verified successfully`);
    } catch (err) {
      // Redirect to frontend with error message
      return res.redirect(`http://localhost:3000/verify-email-success?message=Invalid or expired token`);
    }
  }
  @Post('login')
  async login(@Body() loginUserDto: LoginUserDto) {
    return this.userService.login(loginUserDto);
  }


  @UseGuards(AuthGuard('jwt'))
  @Get('profile')
  getProfile(@Request() req) {
    return { message: 'Protected data', user: req.user };
  }
}
