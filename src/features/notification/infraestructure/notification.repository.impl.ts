import { SendEmailOptionsDto } from "../../../shared/application/interfaces";

import { SendCodeRegisterDeviceDto, SendChangePasswordDto, SendRegisterDto } from "../application/dtos";

import { NotificationRepository } from "../domain/repositories";

export class NotificationRepositoryImpl implements NotificationRepository {
  constructor(private readonly datasource: NotificationRepository) {}

  async notifySendCodeRegisterDevice(dto: SendCodeRegisterDeviceDto): Promise<void> {
    return await this.datasource.notifySendCodeRegisterDevice(dto);
  }

  async notifyChangePassowrd(dto: SendChangePasswordDto): Promise<void> {
    return await this.datasource.notifyChangePassowrd(dto);
  }

  async notifyRecoveryPassword(dto: SendRegisterDto): Promise<void> {
    return await this.datasource.notifyRecoveryPassword(dto);
  }

  async sendMail(data: SendEmailOptionsDto): Promise<void> {
    return await this.datasource.sendMail(data);
  }

  async notifyLoginCode(dto: SendRegisterDto): Promise<void> {
    return await this.datasource.notifyLoginCode(dto);
  }

  async notifyRegisterCode(dto: SendRegisterDto): Promise<void> {
    return await this.datasource.notifyRegisterCode(dto);
  }

  async notifyResendCode(dto: SendRegisterDto): Promise<void> {
    return await this.datasource.notifyResendCode(dto);
  }
}
