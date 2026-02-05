import { Controller, HttpNext, HttpRequest, HttpResponse } from "../../../../shared/application/interfaces";

import { LoginResendCodeUseCase } from "../../application/usecases";

export class LoginResendCodeController implements Controller {
  constructor(private readonly useCase: LoginResendCodeUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const { email } = httpRequest.body;

      await this.useCase.execute({ email });

      return {
        message: "Código reenviado correctamente, validar correo.",
        statusCode: 201,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
