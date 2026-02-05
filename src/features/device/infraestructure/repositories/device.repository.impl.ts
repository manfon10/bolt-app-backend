import { RegisterDeviceDto, UpdateDeviceDto } from "../../application/dtos";

import { DeviceDatasource } from "../../domain/datasources";
import { DeviceEntity } from "../../domain/entities";
import { DeviceRepository } from "../../domain/repositories";

export class DeviceRepositoryImpl implements DeviceRepository {
  constructor(private readonly datasource: DeviceDatasource) {}

  async delete(id: number): Promise<void> {
    return await this.datasource.delete(id);
  }

  async getAllByUser(user_id: number): Promise<DeviceEntity[]> {
    return await this.datasource.getAllByUser(user_id);
  }

  async getById(id: number): Promise<DeviceEntity> {
    return await this.datasource.getById(id);
  }

  async getByDeviceId(device_id: string): Promise<DeviceEntity> {
    return await this.datasource.getByDeviceId(device_id);
  }

  async getTrustedDevice(user_id: number): Promise<DeviceEntity> {
    return await this.datasource.getTrustedDevice(user_id);
  }

  async generateValidationCode(device_id: string): Promise<string> {
    return this.datasource.generateValidationCode(device_id);
  }

  async register(dto: RegisterDeviceDto): Promise<DeviceEntity> {
    return await this.datasource.register(dto);
  }

  async update(id: number, dto: UpdateDeviceDto): Promise<void> {
    return this.datasource.update(id, dto);
  }
}
