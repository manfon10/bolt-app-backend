import { CreateStationLocationUse } from "../usecases";

import { StationLocationDataSourceImpl } from "../../infraestructure/datasources";
import { StationLocationRepositoryImpl } from "../../infraestructure/repositories";

import { CreateStationLocationController } from "../../presentation/controllers";

export const makeCreateStationLocationController = (): CreateStationLocationController => {
  const stationLocationDatasource = new StationLocationDataSourceImpl();
  const stationLocationRepository = new StationLocationRepositoryImpl(stationLocationDatasource);

  const createStationLocationUse = new CreateStationLocationUse(stationLocationRepository);

  return new CreateStationLocationController(createStationLocationUse);
};
