import { Router } from "express";
import type { ApiResponse } from "../types";

const router = Router();

router.get("/", (_req, res) => {
  const response: ApiResponse<{ status: string; timestamp: string; uptime: number }> = {
    success: true,
    data: {
      status: "ok",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    },
  };
  res.json(response);
});

export default router;
