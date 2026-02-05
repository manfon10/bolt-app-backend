import { AppError } from "../../../../shared/domain/errors";

import { NotificationRepository } from "../../../notification/domain/repositories";

import { DeviceRepository } from "../../domain/repositories";

export class ValidateDeviceUseCase {
  constructor(
    private readonly deviceRepository: DeviceRepository,
    private readonly notificationRepository: NotificationRepository
  ) {}

  async execute(device_id: string): Promise<boolean> {
    const deviceUser = await this.deviceRepository.getByDeviceId(device_id);

    if (!deviceUser) {
      throw AppError.forbidden("El usuario no tiene dispositivos asociados, registro requerido.");
    }

    if (deviceUser && !deviceUser.trusted) {
      const code = await this.deviceRepository.generateValidationCode(device_id);

      await this.notificationRepository.notifySendCodeRegisterDevice({
        code,
        name: `${deviceUser.user.names} ${deviceUser.user.surnames}`,
        to: deviceUser.user.email,
        ...deviceUser,
      });

      throw AppError.forbidden("Dispositivo no es de confianza, verificación requerida.");
    }

    return true;
  }
}
