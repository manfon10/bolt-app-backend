import { CreateCustomerDto, CreateUserDto, UpdateUserDto } from "../../application/dtos";

import { UserEntity } from "../entities";

export abstract class UserRepository {
  abstract countByEmail(email: string): Promise<number>;
  abstract create(dto: CreateUserDto): Promise<UserEntity>;
  abstract createCustomer(data: CreateCustomerDto): Promise<void>;
  abstract findByEmail(email: string): Promise<UserEntity>;
  abstract findById(id: number): Promise<UserEntity>;
  abstract update(id: number, dto: UpdateUserDto): Promise<void>;
}
