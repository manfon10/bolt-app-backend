import { UserDatasourceImpl, UserRepositoryImpl } from "../../../user/infraestructure";

import { AuthService } from "../../infraestructure/services";

import { RefreshTokenController } from "../../presentation/controllers";

import { RefreshTokenUseCase } from "../usecases";

export const makeRefreshTokenController = (): RefreshTokenController => {
  const authService = new AuthService();

  const userDatasource = new UserDatasourceImpl();
  const userRepository = new UserRepositoryImpl(userDatasource);

  const useCase = new RefreshTokenUseCase(userRepository, authService);

  return new RefreshTokenController(useCase);
};
