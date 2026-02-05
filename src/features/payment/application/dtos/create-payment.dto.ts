import { PaymentType } from "../../../../shared/application/interfaces";

export interface CreatePaymentDto {
  user_id: number;
  provider: string;
  provider_payment_id: string;
  status: string;
  currency: string;
  metadata: any;
  amount: number;
  rental_id?: number;
  event_id?: string;
  idempotency_key?: string;
  payment_type: PaymentType;
  payment_method_id: number;
}
