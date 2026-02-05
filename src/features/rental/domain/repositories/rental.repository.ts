import { CreateRentalDto } from "../../application/dto";

import { OrderEntity, RentalEntity } from "../entities";

export abstract class RentalRepository {
  abstract create(data: CreateRentalDto): Promise<RentalEntity>;
  abstract findActiveByBatteryId(battery_id: number): Promise<RentalEntity | null>;
  abstract findOrderById(order_id: string): Promise<OrderEntity | null>;
  abstract findOrdersByUser(user_id: number): Promise<OrderEntity[]>;
  abstract findOrderActiveByUser(user_id: number): Promise<OrderEntity | null>;
  abstract hasActiveRental(user_id: number): Promise<boolean>;
  abstract findActiveRental(user_id: number): Promise<RentalEntity | null>;
  abstract updateByOrderId(order_id: string, data: Partial<CreateRentalDto>): Promise<void>;
  abstract updateByBatteryId(battery_id: number, data: Partial<CreateRentalDto>): Promise<void>;
}
