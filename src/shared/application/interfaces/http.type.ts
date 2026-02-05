import { NextFunction, Request } from "express";

import { UserEntity } from "../../../features/user/domain/entities";

export interface HttpResponse {
  statusCode: number;
  body?: any;
  message: string;
  cookies?: Cookie[];
}

export interface Cookie {
  name: string;
  value: string;
  options?: import("express").CookieOptions;
  cookieClear?: boolean;
}

export interface HttpRequest {
  body: any;
  params: any;
  query: any;
  user?: UserEntity;
  file?: any;
  files?: any;
  headers?: any;
}

export interface HttpNext {
  next: NextFunction;
}

export interface CustomRequest extends Request {
  user?: UserEntity;
}
