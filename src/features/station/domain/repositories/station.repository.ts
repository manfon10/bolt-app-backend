import { CreateStationDto, CreateStationSlotDto, CreateBatteryDto } from "../../application/dtos";

import { StationEntity, StationSlotEntity, BatteryEntity } from "../entities";

export abstract class StationRepository {
  abstract create(data: CreateStationDto): Promise<StationEntity>;
  abstract createOrUpdateSlot(data: Partial<CreateStationSlotDto>): Promise<StationSlotEntity>;
  abstract createOrUpdateBattery(data: Partial<CreateBatteryDto>): Promise<BatteryEntity>;
  abstract findAll(): Promise<StationEntity[]>;
  abstract findByDeviceId(device_id: string): Promise<StationEntity | null>;
  abstract findBatteryBySerialNumber(serial_number: string): Promise<BatteryEntity | null>;
  abstract findById(id: number): Promise<StationEntity | null>;
  abstract updateByDeviceId(device_id: string, data: Partial<CreateStationDto>): Promise<void>;
  abstract updateSlotByStationId(
    slot_id: number,
    station_id: number,
    data: Partial<CreateStationSlotDto>
  ): Promise<void>;
  abstract updateBatteryBySlotAndStationId(
    slot_id: number,
    station_id: number,
    data: Partial<CreateBatteryDto>
  ): Promise<void>;
}
