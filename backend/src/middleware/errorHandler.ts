import type { Request, Response, NextFunction } from "express";
import type { ApiResponse } from "../types";
import { env } from "../config/env";

export function errorHandler(
  err: Error & { statusCode?: number },
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const statusCode = err.statusCode ?? 500;

  if (env.NODE_ENV !== "production") {
    console.error(err.stack);
  }

  const response: ApiResponse = {
    success: false,
    error:
      env.NODE_ENV === "production" && statusCode === 500
        ? "내부 서버 오류"
        : err.message,
  };

  res.status(statusCode).json(response);
}
