import { ChargingStationStatus } from "../../../../shared/application/interfaces";

export interface CreateStationDto {
  total_slots: number;
  last_heartbeat: Date;
  device_id: string;
  qr_code_number: string;
  device_address: string;
  device_info: string;
  signal_strength: number;
  firmware_version: string;
  status?: ChargingStationStatus;
  station_location_id?: number;
  qr_code: string;
}

export interface CreateStationSlotDto {
  return_status: number;
  charging_status: number;
  occupancy_status: number;
  lock_status: number;
  disable_status: number;
  last_updated: Date;
  battery_id: number | null;
  slot_id: number;
  station_id: number;
  slot_version: string;
  status?: number | null;
}

export interface CreateBatteryDto {
  serial_number: string;
  charge_percentage: number;
  station_id: number | null;
  is_fast_charging?: boolean;
  cycle_count?: number;
  status?: number | null;
  line_status?: number | null;
  lock_status?: number | null;
  return_status?: number | null;
  slot_id?: number | null;
  actual_total_capacity?: number | null;
}
