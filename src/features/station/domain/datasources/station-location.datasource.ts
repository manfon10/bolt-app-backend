import { CreateLocationDto } from "../../application/dtos";
import { StationLocationEntity } from "../entities";

export abstract class StationLocationDataSource {
  abstract create(dto: CreateLocationDto): Promise<StationLocationEntity>;
  abstract getAll(): Promise<StationLocationEntity[]>;
}
