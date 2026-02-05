import { Controller, HttpRequest, HttpNext, HttpResponse } from "../../../../shared/application/interfaces";
import { envs } from "../../../../shared/infraestructure/config";

import { LoginValidateCodeUseCase } from "../../application/usecases";

export class LoginValidateCodeController implements Controller {
  constructor(private readonly useCase: LoginValidateCodeUseCase) {}

  async handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      const { code, email } = httpRequest.body;

      const data = await this.useCase.execute({ code, email });

      return {
        message: "Código validado correctamente.",
        statusCode: 201,
        body: data,
        cookies: [
          {
            name: "access_token",
            value: data.access_token,
            options: {
              httpOnly: true,
              secure: envs.NODE_ENV === "production",
              sameSite: "none",
              maxAge: 15 * 60 * 1000,
              path: "/",
            },
          },
          {
            name: "refresh_token",
            value: data.refresh_token,
            options: {
              httpOnly: true,
              secure: envs.NODE_ENV === "production",
              sameSite: "none",
              maxAge: 7 * 24 * 60 * 60 * 1000,
              path: "/",
            },
          },
        ],
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
