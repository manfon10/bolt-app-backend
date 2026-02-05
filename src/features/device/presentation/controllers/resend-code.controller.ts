import { Controller, HttpNext, HttpRequest, HttpResponse } from "../../../../shared/application/interfaces";

import { ResendCodeUseCase } from "../../application/usecases";

export class ResendCodeController implements Controller {
  constructor(private readonly useCase: ResendCodeUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const { id } = httpRequest.user!;

      const { device_id } = httpRequest.body;

      await this.useCase.execute({ device_id, user_id: +id });

      return {
        message: "Código Enviado correctamente.",
        statusCode: 201,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
