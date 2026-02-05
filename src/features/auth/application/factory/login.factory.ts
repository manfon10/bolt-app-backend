import { NotificationDatasourceImpl, NotificationRepositoryImpl } from "../../../notification/infraestructure";

import { UserDatasourceImpl, UserRepositoryImpl } from "../../../user/infraestructure";

import { LoginController } from "../../presentation/controllers";

import { LoginUserUseCase } from "../usecases";

export const makeLoginController = (): LoginController => {
  const userDatasource = new UserDatasourceImpl();
  const userRepository = new UserRepositoryImpl(userDatasource);

  const notificationDatasource = new NotificationDatasourceImpl();
  const notificationRepository = new NotificationRepositoryImpl(notificationDatasource);

  const useCase = new LoginUserUseCase(userRepository, notificationRepository);

  return new LoginController(useCase);
};
