import { Controller, HttpRequest, HttpNext, HttpResponse } from "../../../../shared/application/interfaces";
import { HttpHelper } from "../../../../shared/helpers";

import { GetActiveOrderByUserUseCase } from "../../application/usecases";

export class GetActiveOrderByUserController implements Controller {
  constructor(private readonly useCase: GetActiveOrderByUserUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const user = httpRequest.user!;

      const order = await this.useCase.execute(user.id);

      return HttpHelper.success(order, "Orden obteninda correctamente.", 200);
    } catch (error: any) {
      httpNext(error);
    }
  }
}
