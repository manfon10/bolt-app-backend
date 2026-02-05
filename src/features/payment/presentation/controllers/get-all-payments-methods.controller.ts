import { Controller, HttpRequest, HttpNext, HttpResponse } from "../../../../shared/application/interfaces";
import { HttpHelper } from "../../../../shared/helpers";

import { GetAllPaymentMethodsUseCase } from "../../application/use-cases";

export class GetAllPaymentsMethodsController implements Controller {
  constructor(private readonly useaCase: GetAllPaymentMethodsUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const { id } = httpRequest.user!;

      const methods = await this.useaCase.execute(+id);

      return HttpHelper.success(methods, "Metodos obtenidos correctamente.", 200);
    } catch (error) {
      httpNext(error);
    }
  }
}
