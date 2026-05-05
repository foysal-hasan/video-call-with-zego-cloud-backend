import type { AuthenticatedRequest } from "../middlewares/auth.middleware.ts";

export function getUserIdFromRequest(req: AuthenticatedRequest) {
  return req.body?.sub;
}

