import axios from "axios";
import { v4 as uuid } from "uuid";

import { envs } from "../config";

import {
  CreateCardData,
  CreditCardData,
  Customer,
  CustomerData,
  PaymentData,
  PaymentProvider,
} from "../../application/interfaces";
import { MCreatePaymentResponse } from "../../application/interfaces/mercado-pago.interface";
import { MercadoPagoError } from "../../domain/errors";

export class MercadoPagoProvider implements PaymentProvider {
  private readonly url: string = "https://api.mercadopago.com";

  async associateCardToCustomer(customer_id: string, token: string): Promise<void> {
    const response = await axios.post(
      `${this.url}/v1/customers/${customer_id}/cards`,
      { token },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${envs.MERCADOPAGO_ACCESS_TOKEN}`,
        },
      }
    );

    return response.data;
  }

  async createPaymentIntent(data: PaymentData): Promise<MCreatePaymentResponse> {
    const idempotencyKey = uuid();

    const response = await axios.post(`${this.url}/v1/payments`, data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${envs.MERCADOPAGO_ACCESS_TOKEN}`,
        "X-Idempotency-Key": idempotencyKey,
      },
    });

    return { ...response.data, idempotency_key: idempotencyKey };
  }

  async createCard(data: CreateCardData): Promise<CreditCardData> {
    const response = await axios.post(`${this.url}/v1/card_tokens`, data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${envs.MERCADOPAGO_ACCESS_TOKEN}`,
      },
    });

    return response.data;
  }

  async createCustomer(data: CustomerData): Promise<Customer> {
    try {
      const response = await axios.post(`${this.url}/v1/customers`, data, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${envs.MERCADOPAGO_ACCESS_TOKEN}`,
        },
      });

      return response.data;
    } catch (error: any) {
      if (error.response) {
        const { status, data: errorData } = error.response;

        switch (status) {
          case 401:
            throw new MercadoPagoError("Token de acceso inválido o expirado", 401, "INVALID_ACCESS_TOKEN");
          case 403:
            throw new MercadoPagoError("No tienes permisos para crear clientes", 403, "INSUFFICIENT_PERMISSIONS");
          case 422:
            throw new MercadoPagoError(
              `Datos de cliente inválidos: ${errorData?.message || "Datos incorrectos"}`,
              422,
              "INVALID_CUSTOMER_DATA",
              JSON.stringify(errorData)
            );
          case 429:
            throw new MercadoPagoError("Límite de requests excedido", 429, "RATE_LIMIT_EXCEEDED");
          default:
            throw new MercadoPagoError(
              `Error del servidor de MercadoPago: ${errorData?.message || "Error desconocido"}`,
              status,
              "MERCADOPAGO_SERVER_ERROR"
            );
        }
      }

      if (error.request) {
        throw new MercadoPagoError("No se pudo conectar con MercadoPago", 0, "NETWORK_ERROR");
      }

      throw new MercadoPagoError("Error inesperado al crear cliente", 500, "UNKNOWN_ERROR", error.message);
    }
  }

  async createMethod(customer_id: string, token: string): Promise<CreditCardData> {
    const response = await axios.post(
      `${this.url}/v1/customers/${customer_id}/cards`,
      { token },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${envs.MERCADOPAGO_ACCESS_TOKEN}`,
        },
      }
    );

    return response.data;
  }

  async findCustomerById(id: string): Promise<Customer | null> {
    const response = await axios.get(`${this.url}/v1/customers/${id}`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${envs.MERCADOPAGO_ACCESS_TOKEN}`,
      },
    });

    return response.data;
  }

  async findCustomerByEmail(email: string): Promise<Customer | null> {
    const response = await axios.get(`${this.url}/v1/customers`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${envs.MERCADOPAGO_ACCESS_TOKEN}`,
      },
      params: {
        email,
      },
    });

    return response.data;
  }

  async getCustomerCards(customer_id: string): Promise<CreditCardData[]> {
    const response = await axios.get(`${this.url}/v1/customers/${customer_id}/cards`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${envs.MERCADOPAGO_ACCESS_TOKEN}`,
      },
    });

    return response.data;
  }

  async handleWebhook(data: any): Promise<void> {
    console.log("Webhook received:", data);
  }

  async releaseAuthorization(payment_id: string): Promise<MCreatePaymentResponse> {
    throw new Error("Method not implemented." + payment_id);
  }
}
