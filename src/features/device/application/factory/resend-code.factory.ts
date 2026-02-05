import { DeviceDatasorceImpl } from "../../infraestructure/datasources";
import { DeviceRepositoryImpl } from "../../infraestructure/repositories";

import { ResendCodeController } from "../../presentation/controllers";

import { NotificationDatasourceImpl, NotificationRepositoryImpl } from "../../../notification/infraestructure";

import { ResendCodeUseCase } from "../usecases";

export const makeResendCodeController = (): ResendCodeController => {
  const deviceDatasource = new DeviceDatasorceImpl();
  const deviceRepository = new DeviceRepositoryImpl(deviceDatasource);

  const notificationDatasource = new NotificationDatasourceImpl();
  const notificationRepository = new NotificationRepositoryImpl(notificationDatasource);

  const useCase = new ResendCodeUseCase(deviceRepository, notificationRepository);

  return new ResendCodeController(useCase);
};
