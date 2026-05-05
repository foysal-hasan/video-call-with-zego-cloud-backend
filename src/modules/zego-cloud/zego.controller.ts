import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/async-handler.ts";
import { getTokenSchema } from "./validator/get-token.validator.ts";
import type { AuthenticatedRequest } from "../../middlewares/auth.middleware.ts";
import { getTokenService } from "./zego.service.ts";


export const getToken =  asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const payload = getTokenSchema.parse(req.body);
  const userId = req.user?.sub
   const result = getTokenService({
    userId: userId!,
    roomId: payload.roomId || null
  })
  
  res.status(200).json(result);
})