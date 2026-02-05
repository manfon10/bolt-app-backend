import express, { Request, Response, NextFunction } from "express";

export const createConditionalBodyParser = (rawBodyPaths: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const needsRawBody = rawBodyPaths.some((path) => req.path.startsWith(path));

    if (needsRawBody) {
      return express.raw({ type: "application/json" })(req, res, next);
    }

    return express.json()(req, res, next);
  };
};
