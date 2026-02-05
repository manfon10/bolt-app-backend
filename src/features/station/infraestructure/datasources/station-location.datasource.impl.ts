import StationLocation from "../../../../shared/infraestructure/database/sequelize/models/station-location.model";

import { CreateLocationDto } from "../../application/dtos";

import { StationLocationDataSource } from "../../domain/datasources";
import { StationLocationEntity } from "../../domain/entities";

export class StationLocationDataSourceImpl implements StationLocationDataSource {
  async create(dto: CreateLocationDto): Promise<StationLocationEntity> {
    const location = await StationLocation.create(dto);

    return StationLocationEntity.fromObject(location);
  }

  async getAll(): Promise<StationLocationEntity[]> {
    const locations = await StationLocation.findAll({
      attributes: ["id", "name", "address", "location", "city", "location_type", "opening_hours"],
    });

    return locations.map(StationLocationEntity.fromObject);
  }
}
