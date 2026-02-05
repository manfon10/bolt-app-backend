import { AuthService } from "../../../features/auth/infraestructure/services";
import { UserDatasourceImpl, UserRepositoryImpl } from "../../../features/user/infraestructure";

import { AuthHandler } from "../http/middlewares";

export class AuthAdapter {
  private authHandler: AuthHandler;

  constructor() {
    const authService = new AuthService();

    const userDataSource = new UserDatasourceImpl();
    const userRepository = new UserRepositoryImpl(userDataSource);

    this.authHandler = new AuthHandler(userRepository, authService);
  }

  getHandler(): AuthHandler {
    return this.authHandler;
  }
}

export const authAdapter = new AuthAdapter().getHandler();
