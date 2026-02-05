import { DeviceDatasorceImpl } from "../../infraestructure/datasources";
import { DeviceRepositoryImpl } from "../../infraestructure/repositories";

import { DeleteDeviceController } from "../../presentation/controllers";

import { DeleteDeviceUseCase } from "../usecases";

export const makeDeleteDeviceController = (): DeleteDeviceController => {
  const deviceDatasource = new DeviceDatasorceImpl();
  const deviceRepository = new DeviceRepositoryImpl(deviceDatasource);

  const useCase = new DeleteDeviceUseCase(deviceRepository);

  return new DeleteDeviceController(useCase);
};
