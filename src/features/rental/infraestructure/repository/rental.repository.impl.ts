import { CreateRentalDto } from "../../application/dto";

import { RentalDatasource } from "../../domain/datasources";
import { OrderEntity, RentalEntity } from "../../domain/entities";
import { RentalRepository } from "../../domain/repositories";

export class RentalRepositoryImpl implements RentalRepository {
  constructor(private readonly datasource: RentalDatasource) {}

  async create(data: CreateRentalDto): Promise<RentalEntity> {
    return await this.datasource.create(data);
  }

  async findActiveRental(user_id: number): Promise<RentalEntity | null> {
    return this.datasource.findActiveRental(user_id);
  }

  async findActiveByBatteryId(battery_id: number): Promise<RentalEntity | null> {
    return await this.datasource.findActiveByBatteryId(battery_id);
  }

  async findOrderById(order_id: string): Promise<OrderEntity | null> {
    return this.datasource.findOrderById(order_id);
  }

  async findOrdersByUser(user_id: number): Promise<OrderEntity[]> {
    return this.datasource.findOrdersByUser(user_id);
  }

  async findOrderActiveByUser(user_id: number): Promise<OrderEntity | null> {
    return this.datasource.findOrderActiveByUser(user_id);
  }

  async hasActiveRental(user_id: number): Promise<boolean> {
    return this.datasource.hasActiveRental(user_id);
  }

  async updateByOrderId(order_id: string, data: Partial<CreateRentalDto>): Promise<void> {
    return await this.datasource.updateByOrderId(order_id, data);
  }

  async updateByBatteryId(battery_id: number, data: Partial<CreateRentalDto>): Promise<void> {
    return await this.datasource.updateByBatteryId(battery_id, data);
  }
}
