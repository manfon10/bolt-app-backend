export interface StationSettings {
  minBatteryLevel: number;
  inventoryReportInterval: number;
  heartbeatInterval: number;
}

export interface SlotStatus {
  charging: "on" | "off" | "error";
  occupied: boolean;
  locked: boolean;
  disabled: boolean;
  priority: "normal" | "low";
  brand_match: boolean;
}

export type BatteryReturnStatus =
  | "success"
  | "failed"
  | "lock_not_closed"
  | "ejection_failed"
  | "brand_mismatch";

export interface SlotExtendedInfo {
  status_code: number;
  battery_version?: string;
  cycle_count?: number;
  battery_health?: number;
  actual_capacity?: number;
  charging_current?: number;
  voltage?: number;
}

export interface Slot {
  id: number;
  status: SlotStatus;
  battery_id: string | null;
  battery_level: number;
  return_status: BatteryReturnStatus;
  extended_info?: SlotExtendedInfo;
}
