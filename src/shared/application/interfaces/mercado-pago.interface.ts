import { PaymentStatus, PaymentTypeId } from "./payment-provider.interface";

export interface MCreateCustomerRequest {
  email: string;
  first_name: string;
  last_name: string;
  phone?: {
    area_code: string;
    number: string;
  };
}

export interface MercadoPagoErrorResponse {
  message: string;
  error: string;
  status: number;
  cause: {
    code: string;
    description: string;
    data: any;
  }[];
}

export interface MCreateCustomerResponse extends MCreateCustomerRequest {
  id: string;
}

export interface MCreatePaymentRequest {
  transaction_amount: number;
  description: string;
  capture: boolean;
  binary_mode: boolean;
  payer: {
    id: string;
    type: string;
    email: string;
  };
  token: string;
  metadata?: any;
  installments: number;
  payment_method_id: string;
}

export enum CurrencyId {
  ARS = "ARS",
  BRL = "BRL",
  CLP = "CLP",
  COP = "COP",
  MXN = "MXN",
  PEN = "PEN",
  USD = "USD",
}

export interface MCreatePaymentResponse {
  id: string;
  date_of_expiration: string;
  status: PaymentStatus;
  status_detail: string;
  transaction_amount: number;
  description: string;
  authorization_code: string;
  currency_id: CurrencyId;
  live_mode: boolean;
  captured: boolean;
  card: {
    id: string;
    first_six_digits: string;
    last_four_digits: string;
    expiration_month: number;
    expiration_year: number;
    date_created: string;
    date_last_updated: string;
  };
  idempotency_key: string;
}

export interface MCreateCardRequest {
  card_number: string;
  expiration_month: number;
  expiration_year: number;
  security_code: string;
  cardholder: {
    name: string;
    identification: {
      type: string;
      number: string;
    };
  };
}

export interface MCreateCardResponse {
  id: string;
  expiration_month: number;
  expiration_year: number;
  first_six_digits: number;
  last_four_digits: number;
  payment_method: {
    id: string;
    name: string;
    payment_type_id: PaymentTypeId;
    thumbnail: string;
  };
}

export interface MFindCustomerResponse {
  paging: Paging;
  results: Result[];
}

export interface Paging {
  limit: number;
  offset: number;
  total: number;
}

export interface Result {
  address: Address;
  addresses: Metadata[];
  cards: Metadata[];
  date_created: Date;
  date_last_updated: Date;
  default_address: string;
  default_card: number;
  email: string;
  first_name: string;
  id: string;
  identification: Identification;
  last_name: string;
  live_mode: boolean;
  metadata: Metadata;
  phone: Phone;
}

export interface Address {
  id: string;
  street_name: string;
  zip_code: string;
}

export interface Metadata {}

export interface Identification {
  number: string;
  type: string;
}

export interface Phone {
  area_code: string;
  number: string;
}
