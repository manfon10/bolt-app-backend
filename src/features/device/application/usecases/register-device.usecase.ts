import { CodeHelper, MapsHelper } from "../../../../shared/helpers";

import { NotificationRepository } from "../../../notification/domain/repositories";

import { DeviceEntity } from "../../domain/entities";
import { DeviceRepository } from "../../domain/repositories";

import { RegisterDeviceWithoutValidationDto } from "../dtos";

export class RegisterDeviceUseCase {
  constructor(
    private readonly deviceRepository: DeviceRepository,
    private readonly notificationRepository: NotificationRepository
  ) {}

  async execute(data: RegisterDeviceWithoutValidationDto): Promise<DeviceEntity> {
    const code = CodeHelper.generateCode(6);

    const location = await MapsHelper.getLocationFromCoordinates(data.latitude, data.longitude);

    const now = new Date();

    const nextCode = new Date(now.getTime() + 60 * 1000);

    const device = await this.deviceRepository.register({
      ...data,
      validation_code: code,
      location,
      next_validation_code_send_at: nextCode,
      trusted: false,
    });

    await this.notificationRepository.notifySendCodeRegisterDevice({
      code,
      device_os: data.device_os,
      device_type: data.device_type,
      location,
      name: `${device.user.names} ${device.user.surnames}`,
      to: device.user.email,
    });

    return device;
  }
}
