import { UserDatasourceImpl, UserRepositoryImpl } from "../../../user/infraestructure";

import { AuthService } from "../../infraestructure/services";

import { LoginValidateCodeController } from "../../presentation/controllers";

import { LoginValidateCodeUseCase } from "../usecases";

export const makeLoginValidateCodeController = (): LoginValidateCodeController => {
  const authService = new AuthService();

  const userDatasource = new UserDatasourceImpl();
  const userRepository = new UserRepositoryImpl(userDatasource);

  const useCase = new LoginValidateCodeUseCase(authService, userRepository);

  return new LoginValidateCodeController(useCase);
};
