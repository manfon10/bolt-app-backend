import { Controller, HttpRequest, HttpNext, HttpResponse } from "../../../../shared/application/interfaces";
import { HttpHelper } from "../../../../shared/helpers";

import { GetAllOrdersByUserUseCase } from "../../application/usecases";

export class GetAllOrdersByUserController implements Controller {
  constructor(private readonly useCase: GetAllOrdersByUserUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const user = httpRequest.user!;

      const orders = await this.useCase.execute(user.id);

      return HttpHelper.success(orders, "Ordednes obtenindas correctamente.", 200);
    } catch (error: any) {
      httpNext(error);
    }
  }
}
