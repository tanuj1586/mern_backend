import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter;

  // ✅ Inject ConfigService
  constructor(private configService: ConfigService) {
    // Create transporter using env variables
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('EMAIL_HOST') || 'smtp.gmail.com',
      port: Number(this.configService.get<number>('EMAIL_PORT')) || 587,
      secure: this.configService.get<string>('EMAIL_SECURE') === 'false', // true for 465, false for 587
      auth: {
        user: this.configService.get<string>('EMAIL_USER'),
        pass: this.configService.get<string>('EMAIL_PASS'),
      },
      tls: {
        rejectUnauthorized: false, // helps avoid some TLS errors in dev
      },
    });
  }

  // Send verification email
  async sendVerificationEmail(to: string, token: string) {
    const url = `http://localhost:3002/users/verify-email?token=${token}`;

    const info = await this.transporter.sendMail({
      from: `"My App" <${this.configService.get<string>('EMAIL_USER')}>`,
      to,
      subject: 'Verify Your Email',
      html: `<p>Please verify your email by clicking this link:</p>
             <a href="${url}">${url}</a>`,
    });

    console.log('Email sent: %s', info.messageId);
    return info;
  }
}
