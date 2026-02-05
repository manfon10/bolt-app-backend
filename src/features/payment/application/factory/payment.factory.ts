import { PaymentProvider, Provider } from "../../../../shared/application/interfaces";
import { AppError } from "../../../../shared/domain/errors";
import { MercadoPagoProvider, StripeProvider } from "../../../../shared/infraestructure/payments";

export class PaymentProviderFactory {
  static getProvider(provider: Provider): PaymentProvider {
    switch (provider) {
      case "mercado-pago":
        return new MercadoPagoProvider();
      case "stripe":
        return new StripeProvider();
      default:
        throw AppError.internalServer("Unsupported payment provider");
    }
  }
}
