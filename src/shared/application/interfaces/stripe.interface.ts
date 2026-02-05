export type StripePaymentIntentStatus =
  | "requires_payment_method"
  | "requires_confirmation"
  | "requires_action"
  | "processing"
  | "succeeded"
  | "requires_capture"
  | "canceled";

export type StripePaymentIntentEvent =
  | "payment_intent"
  | "setup_intent"
  | "charge"
  | "refund"
  | "payment_method";

export type StripeCaptureMethod = "automatic" | "manual";

export interface StripeNextAction {
  type: "use_stripe_sdk";
  use_stripe_sdk: {
    type?: string;
    stripe_js: string;
  };
}

export interface StripePaymentIntent {
  id: string;
  object: StripePaymentIntentEvent;
  amount: number;
  amount_capturable: number;
  amount_received: number;
  application: null;
  application_fee_amount: null;
  automatic_payment_methods: StripeAutomaticPaymentMethods;
  canceled_at: null;
  cancellation_reason: null;
  capture_method: StripeCaptureMethod;
  client_secret: string;
  confirmation_method: StripeCaptureMethod;
  created: number;
  currency: string;
  customer: null;
  description: string;
  excluded_payment_method_types: null;
  last_payment_error: null;
  latest_charge: null;
  livemode: boolean;
  metadata: StripeMetadata;
  next_action: StripeNextAction | null;
  on_behalf_of: null;
  payment_method: null;
  payment_method_configuration_details: null;
  payment_method_types: string[];
  processing: null;
  receipt_email: null;
  review: null;
  setup_future_usage: null;
  shipping: StripeShipping;
  source: null;
  statement_descriptor: null;
  statement_descriptor_suffix: null;
  status: StripePaymentIntentStatus;
  transfer_data: null;
  transfer_group: null;
}

export interface StripeShipping {
  address: StripeAddress;
  carrier: null;
  name: string;
  phone: null;
  tracking_number: null;
}

export interface StripeAutomaticPaymentMethods {
  enabled: boolean;
}

export interface StripeCharges {
  object: string;
  data: any[];
  has_more: boolean;
  total_count: number;
  url: string;
}

export interface StripeMetadata {
  user_id: string;
  order_id: string;
  payment_method_id: number;
  payment_type: string;
}

export interface StripeCustomer {
  id: string;
  object: string;
  email: string;
  name: string;
  phone: string;
  description: string;
  metadata: Record<string, any>;
  invoice_settings: StripeInvoiceSettings;
  shipping: null;
  created: number;
  livemode: boolean;
}

export interface StripeInvoiceSettings {
  default_payment_method: null;
}

export interface StripePaymentMethod {
  id: string;
  object: string;
  type: string;
  card: StripeCard;
  billing_details: StripeBillingDetails;
  customer: string | null;
  metadata: Record<string, any>;
  created: number;
  livemode: boolean;
}

export interface StripeBillingDetails {
  address: StripeAddress;
  email: string;
  name: string;
  phone: string;
}

export interface StripeAddress {
  city: string | null;
  country: string | null;
  line1: string | null;
  line2: string | null;
  postal_code: string | null;
  state: string | null;
}

export interface StripeCard {
  brand: string;
  checks: StripeChecks;
  country: string;
  exp_month: number;
  exp_year: number;
  fingerprint: string;
  funding: string;
  last4: string;
  networks: StripeNetworks;
  three_d_secure_usage: StripeThreeDSecureUsage;
  wallet: null;
}

export interface StripeNetworks {
  available: string[];
  preferred: null;
}

export interface StripeThreeDSecureUsage {
  supported: boolean;
}

export interface StripeAttachedPaymentMethod {
  id: string;
  object: string;
  type: string;
  card: StripeCard;
  billing_details: StripeBillingDetails;
  customer: string;
  metadata: Record<string, any>;
  created: number;
  livemode: boolean;
}

export type StripeCvcCheck = "pass" | "fail" | "unavailable" | "unchecked";

export interface StripeChecks {
  address_line1_check: string | null;
  address_postal_code_check: string | null;
  cvc_check: StripeCvcCheck;
}

export interface StripeCustomerPaymentMethods {
  object: string;
  data: StripeDatum[];
  has_more: boolean;
  url: string;
}

export interface StripeDatum {
  id: string;
  object: string;
  type: string;
  card: StripeCard;
  billing_details: BillingDetails;
  customer: string;
  metadata: Record<string, any>;
  created: number;
  livemode: boolean;
}

export interface BillingDetails {
  address: StripeAddress;
  email: string;
  name: string;
  phone: string;
}

export type StripeEventType =
  | "payment_intent.created"
  | "payment_intent.succeeded"
  | "payment_intent.payment_failed"
  | "payment_method.attached";

export interface StripeEvent<T = any> {
  id: string;
  object: "event";
  api_version: string;
  created: number;
  data: {
    object: T;
  };
  livemode: boolean;
  pending_webhooks: number;
  request: {
    id: string | null;
    idempotency_key: string | null;
  };
  type: StripeEventType;
}
