import { CreateUserDto, CreateCustomerDto, UpdateUserDto } from "../application/dtos";

import { UserDatasource } from "../domain/datasources";
import { UserEntity } from "../domain/entities";
import { UserRepository } from "../domain/repositories";

export class UserRepositoryImpl implements UserRepository {
  constructor(private readonly datasource: UserDatasource) {}

  async countByEmail(email: string): Promise<number> {
    return await this.datasource.countByEmail(email);
  }

  async create(dto: CreateUserDto): Promise<UserEntity> {
    return await this.datasource.create(dto);
  }

  async createCustomer(data: CreateCustomerDto): Promise<void> {
    return await this.datasource.createCustomer(data);
  }

  async findByEmail(email: string): Promise<UserEntity> {
    return await this.datasource.findByEmail(email);
  }

  async findById(id: number): Promise<UserEntity> {
    return await this.datasource.findById(id);
  }

  async update(id: number, dto: UpdateUserDto): Promise<void> {
    return await this.datasource.update(id, dto);
  }
}
