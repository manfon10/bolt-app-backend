import { AppError } from "../../../../shared/domain/errors";
import { CodeHelper } from "../../../../shared/helpers";

import { NotificationRepository } from "../../../notification/domain/repositories";

import { UserRepository } from "../../../user/domain/repositories";

export class LoginUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly notificationRepository: NotificationRepository
  ) {}

  async execute(email: string): Promise<void> {
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw AppError.badRequest("Correo no encontrado. Por favor, verifique su correo.");
    }

    if (user.login_code_expires_at! > new Date()) {
      throw AppError.badRequest("Ya se ha enviado un código que sigue siendo válido.");
    }

    const code = CodeHelper.generateCode(6);

    await this.userRepository.update(user.id, {
      login_code: code,
      login_code_expires_at: new Date(Date.now() + 2 * 60 * 1000),
    });

    await this.notificationRepository.notifyLoginCode({
      code,
      to: email,
      name: `${user.names} ${user.surnames}`,
    });
  }
}
