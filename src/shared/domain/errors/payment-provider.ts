export class PaymentProviderError extends Error {
  constructor(
    message: string,
    public status: number,
    public cause?: string,
    public provider?: string
  ) {
    super(message);

    this.name = "PaymentProviderError";
  }
}
