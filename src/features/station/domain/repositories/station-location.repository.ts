import { CreateLocationDto } from "../../application/dtos";

import { StationLocationEntity } from "../entities";

export abstract class StationLocationRepository {
  abstract create(dto: CreateLocationDto): Promise<StationLocationEntity>;
  abstract getAll(): Promise<StationLocationEntity[]>;
}
