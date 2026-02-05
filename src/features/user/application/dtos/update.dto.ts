export interface UpdateUserDto {
  email?: string;
  password?: string;
  names?: string;
  surnames?: string;
  recovery_code?: string | null;
  login_code?: string | null;
  login_code_expires_at?: Date | null;
  recovery_token?: string | null;
  is_active?: boolean;
  verified_email?: boolean;
  last_login?: Date | null;
  mercadopago_customer_id?: string | null;
}
