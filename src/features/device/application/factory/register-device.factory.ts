import { DeviceDatasorceImpl } from "../../infraestructure/datasources";
import { DeviceRepositoryImpl } from "../../infraestructure/repositories";

import { RegisterDeviceController } from "../../presentation/controllers";

import { NotificationDatasourceImpl, NotificationRepositoryImpl } from "../../../notification/infraestructure";

import { RegisterDeviceUseCase } from "../usecases";

export const makeRegisterDeviceController = (): RegisterDeviceController => {
  const deviceDatasource = new DeviceDatasorceImpl();
  const deviceRepository = new DeviceRepositoryImpl(deviceDatasource);

  const notificationDatasource = new NotificationDatasourceImpl();
  const notificationRepository = new NotificationRepositoryImpl(notificationDatasource);

  const useCase = new RegisterDeviceUseCase(deviceRepository, notificationRepository);

  return new RegisterDeviceController(useCase);
};
