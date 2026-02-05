import { UserEntity } from "../../../user/domain/entities";

export interface CreateRentalDto {
  order_id: string;
  start_station_id: number;
  battery_id?: number;
  start_slot?: number;
  start_time?: Date;
  status?: string;
  end_slot?: number;
  end_station_id?: number;
  cost?: number;
  end_time?: Date;
  user_id?: number;
  is_fast_charging?: boolean;
  is_completed?: boolean;
}

export interface CreateRentalRequestDto {
  station: string;
  user: UserEntity;
}
