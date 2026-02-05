import { OrderEntity } from "../../domain/entities";
import { RentalRepository } from "../../domain/repositories";

export class GetActiveOrderByUserUseCase {
  constructor(private readonly rentalRepository: RentalRepository) {}

  async execute(user_id: number): Promise<OrderEntity | null> {
    const order = await this.rentalRepository.findOrderActiveByUser(user_id);

    return order;
  }
}
