import type { Request, Response } from "express";
import type { ApiResponse } from "../types";

export function notFound(req: Request, res: Response): void {
  const response: ApiResponse = {
    success: false,
    error: `경로를 찾을 수 없습니다: ${req.method} ${req.path}`,
  };
  res.status(404).json(response);
}
