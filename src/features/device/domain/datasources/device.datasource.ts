import { RegisterDeviceDto, UpdateDeviceDto } from "../../application/dtos";
import { DeviceEntity } from "../entities/device.entity";

export abstract class DeviceDatasource {
  abstract delete(id: number): Promise<void>;
  abstract getAllByUser(user_id: number): Promise<DeviceEntity[]>;
  abstract getById(id: number): Promise<DeviceEntity>;
  abstract getByDeviceId(device_id: string): Promise<DeviceEntity>;
  abstract getTrustedDevice(user_id: number): Promise<DeviceEntity>;
  abstract generateValidationCode(device_id: string): Promise<string>;
  abstract register(dto: RegisterDeviceDto): Promise<DeviceEntity>;
  abstract update(id: number, dto: UpdateDeviceDto): Promise<void>;
}
