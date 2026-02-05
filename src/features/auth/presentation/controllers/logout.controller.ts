import { Controller, HttpRequest, HttpNext, HttpResponse } from "../../../../shared/application/interfaces";
import { envs } from "../../../../shared/infraestructure/config";

export class LogoutController implements Controller {
  async handle(_httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void> {
    try {
      return {
        message: "Sesión Terminada correctamente.",
        statusCode: 201,
        cookies: [
          {
            name: "access_token",
            value: "",
            cookieClear: true,
            options: {
              httpOnly: true,
              secure: envs.NODE_ENV === "production",
              sameSite: "none",
            },
          },
          {
            name: "refresh_token",
            value: "",
            cookieClear: true,
            options: {
              httpOnly: true,
              secure: envs.NODE_ENV === "production",
              sameSite: "none",
            },
          },
        ],
      };
    } catch (error) {
      httpNext(error);
    }
  }
}
