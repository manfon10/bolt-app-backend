import { OrderEntity } from "../../domain/entities";
import { RentalRepository } from "../../domain/repositories";

export class GetOrderByIdUseCase {
  constructor(private readonly rentalRepository: RentalRepository) {}

  async execute(order_id: string): Promise<OrderEntity | null> {
    const order = await this.rentalRepository.findOrderById(order_id);

    return order;
  }
}
