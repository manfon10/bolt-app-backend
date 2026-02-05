import { HttpResponse } from "../application/interfaces";

export class HttpHelper {
  static success<T>(data: T, message: string, statusCode: number): HttpResponse {
    return {
      statusCode,
      body: data,
      message,
    };
  }
}
