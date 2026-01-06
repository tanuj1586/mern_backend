import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { PassportModule } from '@nestjs/passport';
import { User, UserSchema } from 'src/schema/user.schema';
import { MailService } from 'src/service/mail.service';
import { JwtStrategy } from 'src/strategy/jwt.strategy';
import { UserController } from 'src/User/user.controller';
import { UserService } from 'src/User/user.service';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const secret = configService.get<string>('JWT_SECRET') || 'defaultSecret';
        const expiresIn = configService.get<string>('JWT_EXPIRE_IN') || '1h';

        return {
          secret,
          signOptions: {
            expiresIn: expiresIn as any, // ✅ cast to any to satisfy TS
          },
        };
      },
    }),
  ],
  providers: [UserService, JwtStrategy, MailService],
  controllers: [UserController],
})
export class UserModule {}
