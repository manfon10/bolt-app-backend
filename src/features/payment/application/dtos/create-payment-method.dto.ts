export interface CreatePaymentMethodDto {
  user_id: number;
  provider: string;
  token: string;
  expiration_month: number;
  expiration_year: number;
  last_four_digits: number;
  issuer: string;
  is_default: boolean;
}
