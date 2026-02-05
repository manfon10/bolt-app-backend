import { Controller, HttpRequest, HttpNext, HttpResponse } from "../../../../shared/application/interfaces";

import { ValidateCodeUseCase } from "../../application/usecases";

export class ValidateCodeController implements Controller {
  constructor(private readonly useCase: ValidateCodeUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const { id } = httpRequest.user!;

      const { code, device_id } = httpRequest.body;

      await this.useCase.execute({ code, device_id, user_id: +id });

      return {
        message: "Dispotivo validado correctamente.",
        statusCode: 201,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
