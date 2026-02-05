import axios, { AxiosInstance } from "axios";
import { v4 as uuid } from "uuid";

import { envs } from "../config";
import {
  CreateCardData,
  CreateCreditCardData,
  CreatePaymentData,
  CreditCardData,
  Customer,
  CustomerData,
  PaymentData,
  PaymentProvider,
  PaymentStatus,
  StripeAttachedPaymentMethod,
  StripeCustomer,
  StripeCustomerPaymentMethods,
  StripePaymentIntent,
  StripePaymentMethod,
} from "../../application/interfaces";
import { PaymentProviderError } from "../../domain/errors";

export class StripeProvider implements PaymentProvider {
  private readonly url: string = "https://api.stripe.com";
  private readonly client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: this.url,
      headers: {
        Authorization: `Bearer ${envs.STRIPE_PRIVATE_KEY}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });
  }

  async createPaymentIntent(data: PaymentData): Promise<CreatePaymentData> {
    try {
      const idempotencyKey = uuid();

      const formData = this.formatFormData({
        amount: data.transaction_amount * 100,
        currency: "COP",
        customer: data.customer_id,
        payment_method: data.token,
        confirm: true,
        off_session: true,
        capture_method: data.capture ? "manual" : "automatic",
        "automatic_payment_methods[enabled]": true,
        "automatic_payment_methods[allow_redirects]": "never",
        description: data.description,
        "metadata[user_id]": data.metadata.user_id,
        "metadata[order_id]": data.metadata.order_id,
        "metadata[payment_method_id]": data.metadata.payment_method_id,
        "metadata[payment_type]": data.metadata.payment_type,
      });

      const response = await this.client.post<StripePaymentIntent>(`/v1/payment_intents`, formData, {
        headers: {
          "Idempotency-Key": idempotencyKey,
        },
      });

      let next_action;

      if (response.data.next_action) {
        next_action = response.data.next_action;
      }

      return {
        description: response.data.description,
        id: response.data.id,
        idempotency_key: idempotencyKey,
        status: this.mapStripeStatus(response.data.status),
        transaction_amount: response.data.amount,
        next_action,
        client_secret: response.data.client_secret,
      };
    } catch (error: any) {
      this.handleError(error);
    }
  }

  async createCustomer(data: CustomerData): Promise<Customer> {
    try {
      const formData = this.formatFormData({
        email: data.email,
        name: `${data.first_name} ${data.last_name}`,
        ...(data.phone && { phone: data.phone }),
        ...(data.metadata && {
          metadata: JSON.stringify(data.metadata),
        }),
      });

      const response = await this.client.post<StripeCustomer>(`/v1/customers`, formData);

      return {
        id: response.data.id,
        cards: [],
        email: response.data.email,
        name: response.data.name,
        metadata: response.data.metadata,
      };
    } catch (error: any) {
      this.handleError(error);
    }
  }

  async createCard(data: CreateCardData): Promise<CreditCardData> {
    try {
      const formData = this.formatFormData({
        "card[number]": data.card_number,
        "card[exp_month]": data.expiration_month.toString(),
        "card[exp_year]": data.expiration_year.toString(),
        "card[cvc]": data.security_code,
      });

      const response = await this.client.post(`/v1/tokens`, formData);

      return response.data.data;
    } catch (error: any) {
      this.handleError(error);
    }
  }

  async createMethod(customer_id: string, token: string): Promise<CreateCreditCardData> {
    try {
      const formData = this.formatFormData({
        type: "card",
        "card[token]": token,
      });

      const payment_method = await this.client.post<StripePaymentMethod>(`/v1/payment_methods`, formData);

      const customer = this.formatFormData({
        customer: customer_id,
      });

      const response = await this.client.post<StripeAttachedPaymentMethod>(
        `/v1/payment_methods/${payment_method.data.id}/attach`,
        customer
      );

      return {
        brand: response.data.card.brand,
        card_holder_name: "",
        customer_id: response.data.customer,
        expiration_month: response.data.card.exp_month,
        expiration_year: response.data.card.exp_year,
        last_four_digits: +response.data.card.last4,
        token: payment_method.data.id,
      };
    } catch (error: any) {
      this.handleError(error);
    }
  }

  async findCustomerById(id: string): Promise<Customer | null> {
    try {
      const response = await this.client.get<StripeCustomer>(`/v1/customers/${id}`);

      return {
        id: response.data.id,
        cards: [],
        email: response.data.email,
        name: response.data.name,
        metadata: response.data.metadata,
      };
    } catch (error) {
      this.handleError(error);
    }
  }

  async findCustomerByEmail(email: string): Promise<Customer | null> {
    try {
      const response = await this.client.get<StripeCustomer>(`/v1/customers`, {
        params: {
          email,
          limit: 1,
        },
      });

      return {
        id: response.data.id,
        cards: [],
        email: response.data.email,
        name: response.data.name,
        metadata: response.data.metadata,
      };
    } catch (error) {
      this.handleError(error);
    }
  }

  async getCustomerCards(customer_id: string): Promise<CreditCardData[]> {
    try {
      const response = await this.client.get<StripeCustomerPaymentMethods>(`/v1/payment_methods`, {
        params: {
          type: "card",
          limit: 100,
          customer: customer_id,
        },
      });

      return response.data.data.map((card) => ({
        brand: card.card.brand,
        card_holder_name: card.billing_details.name || "",
        customer_id: card.customer,
        expiration_month: card.card.exp_month,
        expiration_year: card.card.exp_year,
        id: card.id,
        last_four_digits: +card.card.last4,
        token: "",
      }));
    } catch (error: any) {
      this.handleError(error);
    }
  }

  async handleWebhook(data: any): Promise<void> {
    console.log(data);
  }

  async releaseAuthorization(payment_id: string): Promise<CreatePaymentData> {
    try {
      const response = await this.client.post(`/v1/payment_intents/${payment_id}/cancel`, {});

      return {
        description: response.data.description || "",
        id: response.data.id,
        status: this.mapStripeStatus(response.data.status),
        transaction_amount: response.data.amount,
      };
    } catch (error) {
      this.handleError(error);
    }
  }

  private formatFormData(data: Record<string, any>): string {
    return Object.entries(data)
      .filter(([_, v]) => v !== undefined && v !== null)
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
      .join("&");
  }

  private mapStripeStatus(status: string): PaymentStatus {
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
  }

  private handleError(error: any): never {
    const stripeError = error.response?.data?.error;

    throw new PaymentProviderError(
      stripeError?.message || "Error procesando el pago",
      error.response.status || 500,
      "stripe",
      stripeError?.message
    );
  }
}
