import { GetAllStationsUseCase } from "../usecases";

import { StationDatasourceImpl } from "../../infraestructure/datasources";
import { StationRepositoryImpl } from "../../infraestructure/repositories";

import { GetAllStationsController } from "../../presentation/controllers";

export const makeGetAllStationsController = (): GetAllStationsController => {
  const stationLocationDatasource = new StationDatasourceImpl();
  const stationLocationRepository = new StationRepositoryImpl(stationLocationDatasource);

  const getAllStationsUseCase = new GetAllStationsUseCase(stationLocationRepository);

  return new GetAllStationsController(getAllStationsUseCase);
};
