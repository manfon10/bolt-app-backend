import { OrderEntity } from "../../domain/entities";
import { RentalRepository } from "../../domain/repositories";

export class GetAllOrdersByUserUseCase {
  constructor(private readonly rentalRepository: RentalRepository) {}

  async execute(user_id: number): Promise<OrderEntity[]> {
    const orders = await this.rentalRepository.findOrdersByUser(user_id);

    return orders;
  }
}
