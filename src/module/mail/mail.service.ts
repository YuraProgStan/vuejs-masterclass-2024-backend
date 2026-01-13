import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter;

  constructor(private readonly configService: ConfigService) {
    const port = this.configService.get<number>('app.mailPort');
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('app.mailHost'),
      port,
      secure: port === 465,
      auth: {
        user: this.configService.get<string>('app.mailUser'),
        pass: this.configService.get<string>('app.mailAppPassword'),
      },
    });
  }

  async sendActivationMail(to: string, token: string): Promise<void> {
    const url = this.configService.get<string>('app.frontendBaseUrl');
    const link = `${url}/activate?token=${token}`;

    await this.transporter.sendMail({
      from: this.configService.get<string>('app.mailUser'),
      to,
      subject: 'Активація акаунта',
      html: `
        <p>Для активації акаунта перейдіть за посиланням:</p>
        <a href="${link}">${link}</a>
      `,
    });
  }

  async sendPasswordResetMail(to: string, token: string): Promise<void> {
    const frontendUrl = this.configService.get<string>('app.frontendBaseUrl');
    const resetLink = `${frontendUrl}/reset-password?token=${token}`;

    await this.transporter.sendMail({
      from: this.configService.get<string>('app.mailUser'),
      to,
      subject: 'Скинути пароль',
      html: `
      <p>Ви запросили скинути пароль. Щоб змінити пароль, перейдіть за посиланням:</p>
      <a href="${resetLink}">${resetLink}</a>
      <p>Якщо ви не запитували скидання пароля, просто проігноруйте цього листа.</p>
    `,
    });
  }
}
