import { MapsHelper } from "../../../../shared/helpers";

import { StationLocationEntity } from "../../domain/entities";
import { StationLocationRepository } from "../../domain/repositories";

import { CreateLocationDto } from "../dtos";

export class CreateStationLocationUse {
  constructor(private readonly stationLocationRepository: StationLocationRepository) {}

  async execute(dto: CreateLocationDto): Promise<StationLocationEntity[]> {
    const { address } = dto;

    const { latitude, longitude } = await MapsHelper.getCoordinatesFromAddress(address);

    await this.stationLocationRepository.create({
      ...dto,
      location: { type: "Point", coordinates: [longitude, latitude] },
    });

    const stations = await this.stationLocationRepository.getAll();

    return stations;
  }
}
