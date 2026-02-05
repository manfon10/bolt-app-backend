export class MercadoPagoError extends Error {
  constructor(message: string, public status: number, public code?: string, public cause?: string) {
    super(message);

    this.name = "MercadoPagoError";
  }
}
