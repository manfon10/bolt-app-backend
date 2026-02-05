import { AppError } from "../../../../shared/domain/errors";

import { NotificationRepository } from "../../../notification/domain/repositories";

import { DeviceRepository } from "../../domain/repositories";

import { DeviceResendCodeDto } from "../dtos";

export class ResendCodeUseCase {
  constructor(
    private readonly deviceRepository: DeviceRepository,
    private readonly notifictionRepository: NotificationRepository
  ) {}

  async execute(data: DeviceResendCodeDto): Promise<void> {
    const device = await this.deviceRepository.getByDeviceId(data.device_id);

    const now = new Date();

    if (now < device.next_validation_code_send_at) {
      throw AppError.badRequest("No ha pasado 1 minuto desde el envio solicitado.");
    }

    const code = await this.deviceRepository.generateValidationCode(data.device_id);

    await this.notifictionRepository.notifySendCodeRegisterDevice({
      code,
      device_os: device.device_os,
      device_type: device.device_type,
      location: device.location,
      name: `${device.user.names} ${device.user.surnames}`,
      to: device.user.email,
    });
  }
}
