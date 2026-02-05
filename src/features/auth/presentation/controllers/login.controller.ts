import { Controller, HttpNext, HttpRequest, HttpResponse } from "../../../../shared/application/interfaces";
import { LoginUserUseCase } from "../../application/usecases";

export class LoginController implements Controller {
  constructor(private readonly useCase: LoginUserUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const { email } = httpRequest.body;

      await this.useCase.execute(email);

      return {
        message: "Código enviado al correo.",
        statusCode: 201,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
