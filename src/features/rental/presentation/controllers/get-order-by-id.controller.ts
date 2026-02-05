import { Controller, HttpRequest, HttpNext, HttpResponse } from "../../../../shared/application/interfaces";
import { HttpHelper } from "../../../../shared/helpers";

import { GetOrderByIdUseCase } from "../../application/usecases";

export class GetOrderByIdController implements Controller {
  constructor(private readonly useCase: GetOrderByIdUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const { id } = httpRequest.params;

      const order = await this.useCase.execute(id);

      return HttpHelper.success(order, "Orden obteninda correctamente.", 200);
    } catch (error: any) {
      httpNext(error);
    }
  }
}
