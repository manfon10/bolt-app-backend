import { NotificationDatasourceImpl, NotificationRepositoryImpl } from "../../../notification/infraestructure";
import { UserDatasourceImpl, UserRepositoryImpl } from "../../../user/infraestructure";
import { RegisterController } from "../../presentation/controllers";
import { RegisterUseCase } from "../usecases";

export const makeRegisterController = (): RegisterController => {
  const notificationDatasource = new NotificationDatasourceImpl();
  const notificationRepository = new NotificationRepositoryImpl(notificationDatasource);

  const userDatasource = new UserDatasourceImpl();
  const userRepository = new UserRepositoryImpl(userDatasource);

  const useCase = new RegisterUseCase(notificationRepository, userRepository);

  return new RegisterController(useCase);
};
