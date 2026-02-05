import { AppError } from "../../../../shared/domain/errors";
import { CodeHelper } from "../../../../shared/helpers";

import { NotificationRepository } from "../../../notification/domain/repositories/notification.repository";
import { UserRepository } from "../../../user/domain/repositories";

import { ResendCodeRegisterDto } from "../dtos";

export class LoginResendCodeUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly notificationRepository: NotificationRepository
  ) {}

  async execute(data: ResendCodeRegisterDto): Promise<void> {
    try {
      const user = await this.userRepository.findByEmail(data.email);

      if (!user) {
        throw AppError.badRequest("El correo no se encuentra registrado en el sistema.");
      }

      const code = CodeHelper.generateCode(6);

      await this.userRepository.update(user.id, {
        login_code: code,
        login_code_expires_at: new Date(Date.now() + 5 * 60 * 1000),
      });

      await this.notificationRepository.notifyResendCode({
        code,
        name: `${user.names} ${user.surnames}`,
        to: data.email,
      });
    } catch (error) {
      throw AppError.badRequest(error as string);
    }
  }
}
