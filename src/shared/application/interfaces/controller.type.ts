import { HttpNext, HttpRequest, HttpResponse } from "./http.type";

export interface Controller {
  handle(httpRequest: HttpRequest, httpNext: HttpNext["next"]): Promise<HttpResponse | void>;
}
