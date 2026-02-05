import { CreateLocationDto } from "../../application/dtos";

import { StationLocationDataSource } from "../../domain/datasources";
import { StationLocationEntity } from "../../domain/entities";
import { StationLocationRepository } from "../../domain/repositories";

export class StationLocationRepositoryImpl implements StationLocationRepository {
  constructor(private readonly datasource: StationLocationDataSource) {}

  async create(dto: CreateLocationDto): Promise<StationLocationEntity> {
    return await this.datasource.create(dto);
  }

  async getAll(): Promise<StationLocationEntity[]> {
    return await this.datasource.getAll();
  }
}
