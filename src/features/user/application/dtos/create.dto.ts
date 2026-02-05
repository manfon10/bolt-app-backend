export interface CreateUserDto {
  email: string;
  names: string;
  surnames: string;
}

export interface CreateCustomerDto {
  user_id: number;
  provider: string;
  customer_id: string;
}
