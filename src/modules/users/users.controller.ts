import type { Request, Response } from "express";

import { asyncHandler } from "../../utils/async-handler.js";
import { getAllUsers } from "./users.service.js";
import type { AuthenticatedRequest } from "../../middlewares/auth.middleware.ts";

export const getUsers = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const users = await getAllUsers(req.user?.sub);

  res.status(200).json({
    success: true,
    message: "Users fetched successfully",
    data: users,
  });
});
