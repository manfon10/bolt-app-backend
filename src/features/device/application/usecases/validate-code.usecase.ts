import { AppError } from "../../../../shared/domain/errors";

import { DeviceRepository } from "../../domain/repositories";

import { DeviceValidateCodeDto } from "../dtos";

export class ValidateCodeUseCase {
  constructor(private readonly deviceRepository: DeviceRepository) {}

  async execute(data: DeviceValidateCodeDto): Promise<void> {
    const device = await this.deviceRepository.getByDeviceId(data.device_id);

    if (data.code !== device.validation_code) {
      throw AppError.badRequest("El código es incorrecto");
    }

    const userDevice = await this.deviceRepository.getTrustedDevice(data.user_id);

    if (userDevice.trusted) {
      await this.deviceRepository.update(userDevice.id, { trusted: false });
    }

    await this.deviceRepository.update(device.id, {
      trusted: true,
      validation_code: null,
      next_validation_code_send_at: null,
    });
  }
}
