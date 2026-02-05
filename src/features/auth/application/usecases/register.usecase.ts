import { AppError } from "../../../../shared/domain/errors";
import { CodeHelper } from "../../../../shared/helpers";

import { NotificationRepository } from "../../../notification/domain/repositories";

import { CreateUserDto } from "../../../user/application/dtos";
import { UserRepository } from "../../../user/domain/repositories";

export class RegisterUseCase {
  constructor(
    private readonly notificationRepository: NotificationRepository,
    private readonly userRepository: UserRepository
  ) {}

  async execute(data: CreateUserDto): Promise<void> {
    const code = CodeHelper.generateCode(6);

    const emailExist = await this.userRepository.countByEmail(data.email);

    if (emailExist >= 1) {
      throw AppError.badRequest("El correo ya existe en nuestro sistema.");
    }

    const user = await this.userRepository.create(data);

    await this.userRepository.update(user.id, {
      login_code: code,
      login_code_expires_at: new Date(Date.now() + 15 * 60 * 1000),
    });

    await this.notificationRepository.notifyRegisterCode({
      code,
      name: `${user.names} ${user.surnames}`,
      to: user.email,
    });
  }
}
