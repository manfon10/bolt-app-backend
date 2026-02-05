import { AppError } from "../../../../shared/domain/errors";

import { UserRepository } from "../../../user/domain/repositories";

import { AuthEntity } from "../../domain/entities";

import { AuthService } from "../../infraestructure/services";

import { LoginValidateCodeDto } from "../dtos";

export class LoginValidateCodeUseCase {
  constructor(private readonly authService: AuthService, private readonly userRepository: UserRepository) {}

  async execute(data: LoginValidateCodeDto): Promise<AuthEntity> {
    try {
      const user = await this.userRepository.findByEmail(data.email);

      if (!user) {
        throw AppError.badRequest("Usuario no existe en nuestro sistema.");
      }

      if (!user.login_code) {
        throw AppError.badRequest("No tiene un codigo de verificación, vuelva a iniciar sesión.");
      }

      const code = this.authService.validateLoginCode({
        code: data.code,
        login_code: user.login_code!,
      });

      if (!code) {
        throw AppError.badRequest("Codigo incorrecto.");
      }

      const now = new Date();

      if (user.login_code_expires_at && user.login_code_expires_at < now) {
        await this.userRepository.update(user.id, {
          login_code_expires_at: null,
          login_code: null,
        });

        throw AppError.badRequest("El codigo ha expirado, genera uno nuevo.");
      }

      await this.userRepository.update(user.id, {
        is_active: true,
        verified_email: true,
        login_code_expires_at: null,
        login_code: null,
        last_login: new Date(),
      });

      const access_token = this.authService.signAccessToken({ id: user.id });
      const refresh_token = this.authService.signRefreshToken({ id: user.id });

      const { is_active, verified_email, login_code, login_code_expires_at, ...loginData } = user;

      return AuthEntity.fromObject({ user: loginData, access_token, refresh_token });
    } catch (error) {
      throw AppError.badRequest(error as string);
    }
  }
}
