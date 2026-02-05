import {
  Controller,
  HttpRequest,
  HttpNext,
  HttpResponse,
  PaymentWebhookEvent,
} from "../../../../shared/application/interfaces";
import { AppError } from "../../../../shared/domain/errors";
import { verifyStripeSignature, HttpHelper } from "../../../../shared/helpers";

import { WebHookUseCase } from "../../application/use-cases";

import { stripeEventAdapter } from "../../infraestructure/adapters";

export class WebHookController implements Controller {
  constructor(private readonly webHookUseCase: WebHookUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const { provider } = httpRequest.params;

      const sig = httpRequest.headers["stripe-signature"] as string;

      const payload = httpRequest.body.toString("utf-8");

      const isValid = verifyStripeSignature(payload, sig);

      if (!isValid) {
        throw AppError.badRequest("Invalid signature");
      }

      const event = JSON.parse(payload);

      let normalized: PaymentWebhookEvent | null = null;

      switch (provider) {
        case "stripe":
          normalized = stripeEventAdapter(event);

          break;
      }

      await this.webHookUseCase.execute(normalized);

      return HttpHelper.success({}, "Metodo de pago guardado correctamente.", 201);
    } catch (error) {
      httpNext(error);
    }
  }
}
