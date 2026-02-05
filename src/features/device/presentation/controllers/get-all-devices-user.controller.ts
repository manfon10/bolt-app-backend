import { Controller, HttpNext, HttpRequest, HttpResponse } from "../../../../shared/application/interfaces";

import { GetAllDevicesUserUseCase } from "../../application/usecases";

export class GetAllDevicesUserController implements Controller {
  constructor(private readonly useCase: GetAllDevicesUserUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const { id } = httpRequest.user!;

      const devices = await this.useCase.execute(+id);

      return {
        message: "Dispotivos obtenidos correctamente.",
        statusCode: 200,
        body: devices,
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
