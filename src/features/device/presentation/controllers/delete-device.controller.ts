import { Controller, HttpNext, HttpRequest, HttpResponse } from "../../../../shared/application/interfaces";

import { DeleteDeviceUseCase } from "../../application/usecases";

export class DeleteDeviceController implements Controller {
  constructor(private readonly useCase: DeleteDeviceUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const { id } = httpRequest.params;

      await this.useCase.execute(+id);

      return {
        message: "Dispotivos eliminado correctamente.",
        statusCode: 201,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
