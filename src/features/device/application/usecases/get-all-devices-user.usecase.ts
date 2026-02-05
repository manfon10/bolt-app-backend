import { DeviceEntity } from "../../domain/entities";
import { DeviceRepository } from "../../domain/repositories";

export class GetAllDevicesUserUseCase {
  constructor(private readonly deviceRepository: DeviceRepository) {}

  async execute(user_id: number): Promise<DeviceEntity[]> {
    const devices = await this.deviceRepository.getAllByUser(user_id);

    return devices;
  }
}
