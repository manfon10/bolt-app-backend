import {
  PaymentStatus,
  StripeEvent,
  StripePaymentIntent,
  PaymentWebhookEvent,
} from "../../../../shared/application/interfaces";

const mapStripeStatus = (status: string): string => {
  switch (status) {
    case "succeeded":
      return PaymentStatus.APPROVED;

    case "processing":
      return PaymentStatus.IN_PROCESS;

    case "requires_action":
      return PaymentStatus.REQUIRES_ACTION;

    case "requires_confirmation":
      return PaymentStatus.PENDING;

    case "requires_payment_method":
      return PaymentStatus.REJECTED;

    case "canceled":
      return PaymentStatus.CANCELLED;

    case "requires_capture":
      return PaymentStatus.APPROVED;

    default:
      return PaymentStatus.REJECTED;
  }
};

export const stripeEventAdapter = (event: StripeEvent<StripePaymentIntent>): PaymentWebhookEvent => {
  return {
    id: event.id,
    amount: event.data.object.amount,
    currency: event.data.object.currency,
    event_type: event.type,
    payment_id: event.data.object.id,
    provider: "stripe",
    idempotency_key: event.request.idempotency_key!,
    raw: event.data.object,
    status: mapStripeStatus(event.data.object.status),
  };
};
