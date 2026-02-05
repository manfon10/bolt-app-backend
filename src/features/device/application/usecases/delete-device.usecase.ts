import { AppError } from "../../../../shared/domain/errors";

import { DeviceRepository } from "../../domain/repositories/device.repository";

export class DeleteDeviceUseCase {
  constructor(private readonly deviceRepository: DeviceRepository) {}

  async execute(id: number): Promise<void> {
    const device = await this.deviceRepository.getById(id);

    if (!device) {
      throw AppError.badRequest("No se encontro el dispositivo seleccionado.");
    }

    await this.deviceRepository.delete(id);
  }
}
