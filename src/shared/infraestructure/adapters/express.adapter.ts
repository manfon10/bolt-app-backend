import { Response, NextFunction } from "express";

import { Controller, CustomRequest, HttpRequest } from "../../application/interfaces";

export const routeAdapter = (controller: Controller) => {
  return async (req: CustomRequest, res: Response, next: NextFunction): Promise<void> => {
    const httpRequest: HttpRequest = {
      body: req.body,
      params: req.params,
      query: req.query,
      user: req.user,
      headers: req.headers,
    };

    controller
      .handle(httpRequest, next)
      .then((response) => {
        if (!response) return;

        if (response.cookies && Array.isArray(response.cookies)) {
          response.cookies.forEach((cookie) => {
            if (cookie.cookieClear) {
              res.clearCookie(cookie.name, cookie.options || {});
            } else {
              res.cookie(cookie.name, cookie.value, cookie.options || {});
            }
          });
        }

        res.status(response.statusCode).json({
          message: response.message,
          statusCode: response.statusCode,
          body: response.body,
        });
      })
      .catch(next);
  };
};
