import { AppError } from "../../../../shared/domain/errors";

import { UserRepository } from "../../../user/domain/repositories";

import { AuthService } from "../../infraestructure/services";

export class RefreshTokenUseCase {
  constructor(private readonly userRepository: UserRepository, private readonly authService: AuthService) {}

  async execute(token: string): Promise<{ access_token: string; refresh_token: string }> {
    try {
      const payload = this.authService.verifyToken(token);

      const user = await this.userRepository.findById(payload.id);

      if (!user) {
        throw AppError.notFound("Usuario no existe.");
      }

      const access_token = this.authService.signAccessToken({ id: user.id });
      const refresh_token = this.authService.signRefreshToken({ id: user.id });

      return {
        access_token,
        refresh_token,
      };
    } catch (error) {
      throw AppError.forbidden("Refresh token inválido o expirado.");
    }
  }
}
