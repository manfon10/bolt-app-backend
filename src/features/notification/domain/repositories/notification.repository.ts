import { SendEmailOptionsDto } from "../../../../shared/application/interfaces";

import { SendChangePasswordDto, SendCodeRegisterDeviceDto, SendRegisterDto } from "../../application/dtos";

export abstract class NotificationRepository {
  abstract sendMail(data: SendEmailOptionsDto): Promise<void>;
  abstract notifyChangePassowrd(dto: SendChangePasswordDto): Promise<void>;
  abstract notifyLoginCode(dto: SendRegisterDto): Promise<void>;
  abstract notifyResendCode(dto: SendRegisterDto): Promise<void>;
  abstract notifyRegisterCode(dto: SendRegisterDto): Promise<void>;
  abstract notifyRecoveryPassword(dto: SendRegisterDto): Promise<void>;
  abstract notifySendCodeRegisterDevice(dto: SendCodeRegisterDeviceDto): Promise<void>;
}
