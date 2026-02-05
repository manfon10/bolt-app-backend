import { CreateStationDto, CreateStationSlotDto, CreateBatteryDto } from "../../application/dtos";

import { StationDataSource } from "../../domain/datasources";
import { StationEntity, StationSlotEntity, BatteryEntity } from "../../domain/entities";
import { StationRepository } from "../../domain/repositories";

export class StationRepositoryImpl implements StationRepository {
  constructor(private datasource: StationDataSource) {}

  async create(data: CreateStationDto): Promise<StationEntity> {
    return await this.datasource.create(data);
  }

  async createOrUpdateSlot(data: CreateStationSlotDto): Promise<StationSlotEntity> {
    return await this.datasource.createOrUpdateSlot(data);
  }

  async createOrUpdateBattery(data: CreateBatteryDto): Promise<BatteryEntity> {
    return await this.datasource.createOrUpdateBattery(data);
  }

  async findById(id: number): Promise<StationEntity | null> {
    return await this.datasource.findById(id);
  }

  async findBatteryBySerialNumber(serial_number: string): Promise<BatteryEntity | null> {
    return await this.datasource.findBatteryBySerialNumber(serial_number);
  }

  async findByDeviceId(device_id: string): Promise<StationEntity | null> {
    return await this.datasource.findByDeviceId(device_id);
  }

  async findAll(): Promise<StationEntity[]> {
    return await this.datasource.findAll();
  }

  async updateByDeviceId(device_id: string, data: Partial<CreateStationDto>): Promise<void> {
    return this.datasource.updateByDeviceId(device_id, data);
  }

  async updateSlotByStationId(slot_id: number, station_id: number, data: Partial<CreateStationSlotDto>): Promise<void> {
    return this.datasource.updateSlotByStationId(slot_id, station_id, data);
  }

  async updateBatteryBySlotAndStationId(
    slot_id: number,
    station_id: number,
    data: Partial<CreateBatteryDto>
  ): Promise<void> {
    return this.datasource.updateBatteryBySlotAndStationId(slot_id, station_id, data);
  }
}
