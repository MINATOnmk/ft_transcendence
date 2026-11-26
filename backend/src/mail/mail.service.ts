// mail/mail.service.ts
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as nodemailer from "nodemailer";

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter;

  constructor(private config: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: config.getOrThrow("MAIL_HOST"),
      port: Number(config.getOrThrow("MAIL_PORT")),
      secure: false, // Port 587 uses STARTTLS
      requireTLS: true,
      auth: {
        user: config.getOrThrow("MAIL_USER"),
        pass: config.getOrThrow("MAIL_PASS"),
      },
    });
  }

  async sendResetLink(to: string, token: string) {
    const link = `${this.config.getOrThrow("FRONTEND_URL")}/reset-password?token=${token}`;

    await this.transporter.sendMail({
      from: {
        name: "ClinicFlow",
        address: this.config.getOrThrow("MAIL_FROM"),
      },
      to,
      subject: "Reset your password",
      html: `
        <p>You asked to reset your password.</p>
        <p><a href="${link}">Choose a new password</a></p>
        <p>This link expires in 30 minutes. If you did not ask for it, ignore this email.</p>
      `,
    });
  }
}
