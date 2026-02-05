import { DeviceDatasorceImpl } from "../../infraestructure/datasources";
import { DeviceRepositoryImpl } from "../../infraestructure/repositories";

import { GetAllDevicesUserController } from "../../presentation/controllers";

import { GetAllDevicesUserUseCase } from "../usecases";

export const makeGetAllDevicesUserController = (): GetAllDevicesUserController => {
  const deviceDatasource = new DeviceDatasorceImpl();
  const deviceRepository = new DeviceRepositoryImpl(deviceDatasource);

  const useCase = new GetAllDevicesUserUseCase(deviceRepository);

  return new GetAllDevicesUserController(useCase);
};
