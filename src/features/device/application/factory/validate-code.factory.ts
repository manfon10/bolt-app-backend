import { DeviceDatasorceImpl } from "../../infraestructure/datasources";
import { DeviceRepositoryImpl } from "../../infraestructure/repositories";

import { ValidateCodeController } from "../../presentation/controllers";

import { ValidateCodeUseCase } from "../usecases";

export const makeValidateCodeController = (): ValidateCodeController => {
  const deviceDatasource = new DeviceDatasorceImpl();
  const deviceRepository = new DeviceRepositoryImpl(deviceDatasource);

  const useCase = new ValidateCodeUseCase(deviceRepository);

  return new ValidateCodeController(useCase);
};
