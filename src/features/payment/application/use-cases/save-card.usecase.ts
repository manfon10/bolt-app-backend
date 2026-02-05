import { CreateCardData, CreditCardData, PaymentProvider } from "../../../../shared/application/interfaces";

export class SaveCardUseCase {
  constructor(private readonly paymentProvider: PaymentProvider) {}

  async execute(data: CreateCardData): Promise<CreditCardData> {
    const card = await this.paymentProvider.createCard(data);

    return card;
  }
}
