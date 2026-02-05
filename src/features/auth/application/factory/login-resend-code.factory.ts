import { NotificationDatasourceImpl, NotificationRepositoryImpl } from "../../../notification/infraestructure";

import { UserDatasourceImpl, UserRepositoryImpl } from "../../../user/infraestructure";

import { LoginResendCodeController } from "../../presentation/controllers";

import { LoginResendCodeUseCase } from "../usecases";

export const makeLoginResendCodeController = (): LoginResendCodeController => {
  const notificationDatasource = new NotificationDatasourceImpl();
  const notificationRepository = new NotificationRepositoryImpl(notificationDatasource);

  const userDatasource = new UserDatasourceImpl();
  const userRepository = new UserRepositoryImpl(userDatasource);

  const useCase = new LoginResendCodeUseCase(userRepository, notificationRepository);

  return new LoginResendCodeController(useCase);
};
