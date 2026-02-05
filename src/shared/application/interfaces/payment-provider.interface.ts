import { StripeNextAction } from "./stripe.interface";

export type Provider = "mercado-pago" | "stripe";

export interface CustomerData {
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  metadata?: Record<string, any>;
}

export interface CreateCardData {
  card_number: string;
  expiration_month: number;
  expiration_year: number;
  security_code: string;
}

export interface CreateCreditCardData {
  token: string;
  customer_id: string;
  card_holder_name: string;
  last_four_digits: number;
  expiration_month: number;
  expiration_year: number;
  brand: string;
}

export interface CreditCardData extends CreateCreditCardData {
  id: string;
}

export interface Customer {
  id: string;
  email: string;
  name: string;
  cards: CreditCardData[];
  metadata?: Record<string, any>;
}

export interface PaymentData {
  transaction_amount: number;
  description: string;
  capture: boolean;
  token: string;
  metadata: Record<string, any>;
  installments: number;
  customer_id: string;
}

export interface CreatePaymentMethodRequest {
  user_id: number;
  token: string;
  is_default: boolean;
}

export interface CreatePaymentData {
  id: string;
  status: string;
  transaction_amount: number;
  description: string;
  idempotency_key?: string;
  next_action?: StripeNextAction;
  client_secret?: string;
}

export enum PaymentStatus {
  APPROVED = "approved",
  PENDING = "pending",
  REJECTED = "rejected",
  IN_PROCESS = "in_process",
  IN_MEDIATION = "in_mediation",
  CANCELLED = "cancelled",
  REFUNDED = "refunded",
  CHARGED_BACK = "charged_back",
  REQUIRES_ACTION = "requires_action",
  REQUIRES_CAPTURE = "required_capture",
}

export enum PaymentType {
  PREAUTHORIZED = "preauthorized",
  REGULAR = "regular",
}

export enum PaymentTypeId {
  CREDIT_CARD = "credit_card",
  DEBIT_CARD = "debit_card",
  PREPAID_CARD = "prepaid_card",
  TICKET = "ticket",
  BANK_TRANSFER = "bank_transfer",
  ATM = "atm",
  DIGITAL_CURRENCY = "digital_currency",
  ACCOUNT_MONEY = "account_money",
}

export interface PaymentWebhookEvent {
  id: string;
  provider: "stripe" | "mercadopago";
  event_type: string;
  payment_id: string;
  amount: number;
  currency: string;
  status: string;
  idempotency_key: string;
  raw: any;
}

export interface PaymentProvider {
  createPaymentIntent(data: PaymentData): Promise<CreatePaymentData>;
  createCustomer(data: CustomerData): Promise<Customer>;
  createCard(data: CreateCardData): Promise<CreditCardData>;
  createMethod(customer_id: string, token: string): Promise<CreateCreditCardData>;
  findCustomerById(id: string): Promise<Customer | null>;
  findCustomerByEmail(email: string): Promise<Customer | null>;
  getCustomerCards(customer_id: string): Promise<CreditCardData[]>;
  handleWebhook(data: any): Promise<void>;
  releaseAuthorization(payment_id: string): Promise<CreatePaymentData>;
}
