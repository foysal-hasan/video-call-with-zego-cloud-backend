import type { Request, Response } from "express";
import { callLogService } from "./call-log.service.ts";
import { getUserIdFromRequest } from "../../utils/auth.ts";
import { asyncHandler } from "../../utils/async-handler.ts";
import type { AuthenticatedRequest } from "../../middlewares/auth.middleware.ts";
import { createCallLogBodySchema } from "./validation/create-call-log.validation.ts";
import { updateCallStatusBodySchema } from "./validation/update-call-log.validation.ts";


export const createCallLog = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const userId = getUserIdFromRequest(req);
      const payload = createCallLogBodySchema.parse(req.body);

    const callLog = await callLogService.createCallLog(userId as string, {
        calleeId: payload.calleeId,
        zegoRoomId: payload.zegoRoomId,
        callType: payload.callType,
    });

    res.status(201).json({
        success: true,
        message: "Call log created successfully.",
        data: callLog,
    });

});



export const updateCallStatus = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
    const userId = getUserIdFromRequest(req);
    const { id } = req.params;
    const payload = updateCallStatusBodySchema.parse(req.body);

    const callLog = await callLogService.updateCallStatus(userId as string, id as string, {
        status: payload.status,
    });

    res.status(200).json({
        success: true,
        message: "Call status updated successfully.",
        data: callLog,
    });

})

export const getMyCallLogs = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {

    const userId = getUserIdFromRequest(req);
    
    const logs = await callLogService.getMyCallLogs(userId as string);

   
    res.status(200).json({
        success: true,
        message: "Call logs fetched successfully.",
        data: logs,
    });

})
