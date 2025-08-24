import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import * as dotenv from 'dotenv';
import { ConfigService } from '@nestjs/config';

dotenv.config();

@Injectable()
export class EmailConfigurationService {
  private transporter: nodemailer.Transporter;

  constructor(private readonly configService?: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get('SMTP_HOST'),
      port: Number(this.configService.get('SMTP_PORT')),
      secure: this.configService.get('SMTP_PORT') === '465',
      auth: {
        user: this.configService.get('SMTP_USER'),
        pass: this.configService.get('SMTP_PASS'),
      },
    });
  }

  async sendEmail(options: {
    email: string;
    name?: string;
    subject: string;
    html: string;
  }) {
    try {
      const mailOptions = {
        from: `"🔔 OneUp Support" <${process.env.SMTP_USER}>`,
        to: options.email,
        subject: options.subject,
        html: options?.html,
      };

      const info = await this.transporter.sendMail(mailOptions);
      Logger.log(
        `Email successfully dispatched to ${options.email}, Message ID: ${info.messageId}`,
      );
    } catch (error) {
      Logger.error(`Failed to send email: ${error.message}`);
      throw error;
    }
  }
}
