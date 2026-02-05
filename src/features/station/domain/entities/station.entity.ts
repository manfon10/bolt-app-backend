import { StationLocationEntity } from "./station-location.entity";

export class BatteryEntity {
  constructor(
    public id: number,
    public serial_number: string,
    public battery_health: string,
    public charge_percentage: number,
    public status: number,
    public station_id: number,
    public line_status: string,
    public is_fast_charging?: boolean,
    public cycle_count?: number,
    public current_station?: StationEntity
  ) {}

  static fromObject(object: { [key: string]: any }): BatteryEntity {
    const {
      id,
      serial_number,
      battery_health,
      charge_percentage,
      status,
      station_id,
      is_fast_charging,
      cycle_count,
      current_station,
      line_status,
    } = object;

    return new BatteryEntity(
      id,
      serial_number,
      battery_health,
      charge_percentage,
      status,
      station_id,
      line_status,
      is_fast_charging,
      cycle_count,
      current_station
    );
  }
}

export class StationSlotEntity {
  constructor(
    public id: number,
    public status: string,
    public last_updated: Date,
    public slot_id: number,
    public charging_status: number,
    public occupancy_status: number,
    public disable_status: number,
    public lock_status: number,
    public battery: BatteryEntity
  ) {}

  static fromObject(object: { [key: string]: any }): StationSlotEntity {
    const {
      id,
      status,
      last_updated,
      slot_id,
      charging_status,
      occupancy_status,
      disable_status,
      lock_status,
      battery,
    } = object;

    return new StationSlotEntity(
      id,
      status,
      last_updated,
      slot_id,
      charging_status,
      occupancy_status,
      disable_status,
      lock_status,
      battery
    );
  }
}

export class StationEntity {
  constructor(
    public id: number,
    public status: number,
    public available_slots: number,
    public last_heartbeat: Date,
    public device_id: string,
    public qr_code_number: string,
    public empty_slots: number,
    public total_slots: number,
    public slots: StationSlotEntity[],
    public location: StationLocationEntity
  ) {}

  static fromObject(object: { [key: string]: any }): StationEntity {
    const {
      id,
      status,
      available_slots,
      last_heartbeat,
      empty_slots,
      total_slots,
      slots,
      location,
      device_id,
      qr_code_number,
    } = object;

    return new StationEntity(
      id,
      status,
      available_slots,
      last_heartbeat,
      device_id,
      qr_code_number,
      empty_slots,
      total_slots,
      slots,
      location
    );
  }
}
