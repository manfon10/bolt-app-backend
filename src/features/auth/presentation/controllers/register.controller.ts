import { Controller, HttpNext, HttpRequest, HttpResponse } from "../../../../shared/application/interfaces";

import { RegisterUseCase } from "../../application/usecases";

export class RegisterController implements Controller {
  constructor(private readonly useCase: RegisterUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const { names, surnames, email } = httpRequest.body;

      await this.useCase.execute({ email, names, surnames });

      return {
        message: "Registro Exitoso, validar Correo Electronico.",
        statusCode: 201,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
