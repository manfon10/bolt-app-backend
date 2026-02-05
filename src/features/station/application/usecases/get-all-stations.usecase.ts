import { StationEntity } from "../../domain/entities";
import { StationRepository } from "../../domain/repositories";

export class GetAllStationsUseCase {
  constructor(private readonly stationRepository: StationRepository) {}

  async execute(): Promise<StationEntity[]> {
    const stations = await this.stationRepository.findAll();

    return stations;
  }
}
