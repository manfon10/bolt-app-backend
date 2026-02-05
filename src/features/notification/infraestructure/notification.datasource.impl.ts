import nodemailer from "nodemailer";
import { htmlToText } from "html-to-text";
import { Resend } from "resend";

import { SendEmailOptionsDto } from "../../../shared/application/interfaces";
import { envs } from "../../../shared/infraestructure/config";

import { SendCodeRegisterDeviceDto, SendChangePasswordDto, SendRegisterDto } from "../application/dtos";

import { NotificationDatasource } from "../domain/datasource";

import { renderLogin, renderRegister, renderResendCodeLogin } from "./templates";

export class NotificationDatasourceImpl implements NotificationDatasource {
  private resend: Resend;

  constructor() {
    this.resend = new Resend(envs.RESEND_API_KEY);
  }

  async sendMail({ dto, route_view, subject, to }: SendEmailOptionsDto): Promise<void> {
    let html: string = "";

    switch (route_view) {
      case "login":
        html = renderLogin(dto);
        break;
      case "resendCodeLogin":
        html = renderResendCodeLogin(dto);
        break;
      case "register":
        html = renderRegister(dto);
        break;
      default:
        break;
    }

    if (envs.NODE_ENV === "production") {
      await this.resend.emails.send({
        from: '"Bolt App [Dev]" <no-reply@notificaciones.inmobiliariamartor.com>',
        to,
        subject,
        html,
        text: htmlToText(html),
      });

      return;
    }

    const transporter = nodemailer.createTransport({
      host: envs.EMAILTRAP_HOST,
      port: envs.EMAILTRAP_PORT,
      auth: {
        user: envs.EMAILTRAP_USER,
        pass: envs.EMAILTRAP_PASS,
      },
    });

    await transporter.sendMail({
      from: "manueldazafon@gmail.com",
      to,
      subject,
      html,
      text: htmlToText(html),
    });
  }

  async notifySendCodeRegisterDevice(dto: SendCodeRegisterDeviceDto): Promise<void> {
    await this.sendMail({
      dto,
      subject: `📲 Nuevo Dispositivo Detectado - ${dto.to}`,
      route_view: "sendCodeRegisterDevice",
      to: dto.to,
    });
  }

  async notifyChangePassowrd(dto: SendChangePasswordDto): Promise<void> {
    await this.sendMail({
      dto,
      subject: `🔑 Tu contraseña ha sido cambiada - ${dto.to}`,
      route_view: "passwordResetSuccessful",
      to: dto.to,
    });
  }

  async notifyLoginCode(dto: SendRegisterDto): Promise<void> {
    await this.sendMail({
      dto,
      subject: `🔑 Tu código de verificación - ${dto.to}`,
      route_view: "login",
      to: dto.to,
    });
  }

  async notifyRegisterCode(dto: SendRegisterDto): Promise<void> {
    await this.sendMail({
      dto,
      subject: `🔑 Tu código de verificación - ${dto.to}`,
      route_view: "register",
      to: dto.to,
    });
  }

  async notifyResendCode(dto: SendRegisterDto): Promise<void> {
    await this.sendMail({
      dto,
      subject: `🔑 Reenvío de tu código de verificación - ${dto.to}`,
      route_view: "resendCodeLogin",
      to: dto.to,
    });
  }

  async notifyRecoveryPassword(dto: SendRegisterDto): Promise<void> {
    await this.sendMail({
      dto,
      subject: `🔑 Solicitud de recuperación de contraseña - ${dto.to}`,
      route_view: "resendCodeResetPassword",
      to: dto.to,
    });
  }
}
