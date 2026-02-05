import { PaymentEntity } from "../../../payment/domain/entities";
import { BatteryEntity, StationEntity } from "../../../station/domain/entities";

import { UserEntity } from "../../../user/domain/entities";

export class OrderEntity {
  constructor(
    public id: number,
    public start_time: Date,
    public end_time: Date,
    public status: string,
    public order_id: string,
    public start_slot: number,
    public end_slot: number | null,
    public cost: number,
    public user: UserEntity,
    public start_station: StationEntity,
    public end_station_id: StationEntity | null,
    public battery: BatteryEntity,
    public total_minutes: number,
    public payments: PaymentEntity,
    public energy_delivered: number
  ) {}

  static fromObject(object: { [key: string]: any }): OrderEntity {
    const {
      id,
      start_time,
      end_time,
      status,
      order_id,
      start_slot,
      end_slot,
      cost,
      user,
      start_station,
      end_station_id,
      battery,
      total_minutes,
      payments,
      energy_delivered,
    } = object;

    return new OrderEntity(
      id,
      start_time,
      end_time,
      status,
      order_id,
      start_slot,
      end_slot,
      cost,
      user,
      start_station,
      end_station_id,
      battery,
      total_minutes,
      payments,
      energy_delivered
    );
  }
}
