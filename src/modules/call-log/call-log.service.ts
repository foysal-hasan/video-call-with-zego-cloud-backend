
import type { CallStatus, CallType } from "../../generated/prisma/enums.ts";
import { prisma } from "../../lib/prisma.ts";
import { ApiError } from "../../utils/api-error.ts";
import type { CreateCallLogInput } from "./validation/create-call-log.validation.ts";
import type { UpdateCallStatusInput } from "./validation/update-call-log.validation.ts";



const FINAL_STATUSES: CallStatus[] = [
  "ENDED",
  "DECLINED",
  "CANCELLED",
  "MISSED",
  "FAILED",
];

const ALLOWED_TRANSITIONS: Record<CallStatus, CallStatus[]> = {
  RINGING: [
    "IN_PROGRESS",
    "DECLINED",
    "CANCELLED",
    "MISSED",
    "FAILED",
  ],

  IN_PROGRESS: ["ENDED"],

  ENDED: [],
  DECLINED: [],
  CANCELLED: [],
  MISSED: [],
  FAILED: [],
};

// type CreateCallLogInput = {
//   calleeId: string;
//   zegoRoomId: string;
//   callType: CallType;
// };

// type UpdateCallStatusInput = {
//   status: CallStatus;
// };

class CallLogService {
  async createCallLog(userId: string, payload: CreateCallLogInput) {
    if (!userId) {
      throw new ApiError(401, "Unauthorized user.");
    }

    if (userId === payload.calleeId) {
      throw new ApiError(400, "You cannot call yourself.");
    }

    const existingCall = await prisma.callLog.findUnique({
      where: {
        zegoRoomId: payload.zegoRoomId,
      },
    });

    if (existingCall) {
      return existingCall;
    }

    const callLog = await prisma.callLog.create({
      data: {
        callerId: userId,
        calleeId: payload.calleeId,
        zegoRoomId: payload.zegoRoomId,
        callType: payload.callType,
        status: "RINGING",
      },
    });

    return callLog;
  }

  async updateCallStatus(
    userId: string,
    callLogId: string,
    payload: UpdateCallStatusInput
  ) {
    if (!userId) {
      throw new ApiError(401, "Unauthorized user.");
    }

    console.log(`Updating call log ${callLogId} to status ${payload.status} by user ${userId}`); // degug log

    const callLog = await prisma.callLog.findUnique({
      where: {
        id: callLogId,
      },
    
    });

    if (!callLog) {
      throw new ApiError(404, "Call log not found.");
    }

    const isParticipant =
      callLog.callerId === userId || callLog.calleeId === userId;

    if (!isParticipant) {
      throw new ApiError(403, "You are not allowed to update this call.");
    }

    const nextStatus = payload.status;

    /**
     * Idempotent protection:
     * ZEGO callbacks may fire on both caller and callee side.
     * If status is already same, return existing data.
     */
    if (callLog.status === nextStatus) {
      return callLog;
    }

    /**
     * If call is already final, do not overwrite it.
     */
    if (FINAL_STATUSES.includes(callLog.status)) {
      return callLog;
    }

    const allowedNextStatuses = ALLOWED_TRANSITIONS[callLog.status];

    if (!allowedNextStatuses.includes(nextStatus)) {
      throw new ApiError(400, `Invalid call status transition from ${callLog.status} to ${nextStatus}.`);
    }

    const now = new Date();

    const updateData: any = {
      status: nextStatus,
    };

    if (nextStatus === "IN_PROGRESS") {
      updateData.answeredAt = callLog.answeredAt || now;
    }

    if (FINAL_STATUSES.includes(nextStatus)) {
      updateData.endedAt = callLog.endedAt || now;
      updateData.endedById = callLog.endedById || userId;

      if (callLog.answeredAt) {
        updateData.durationSeconds = Math.floor(
          (now.getTime() - callLog.answeredAt.getTime()) / 1000
        );
      } else {
        updateData.durationSeconds = 0;
      }
    }

    const updatedCallLog = await prisma.callLog.update({
      where: {
        id: callLogId,
      },
      data: updateData,
    });

    return updatedCallLog;
  }

  async getMyCallLogs(userId: string) {
    if (!userId) {
      throw new ApiError(401, "Unauthorized user.");
    }

    const logs = await prisma.callLog.findMany({
      where: {
        OR: [{ callerId: userId }, { calleeId: userId }],
      },
      orderBy: {
        startedAt: "desc",
      },
        include: {
        caller: {
          select: {
            id: true,
            name: true,
          },
        },
        callee: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      take: 50,
    });

    return logs;
  }
}

export const callLogService = new CallLogService();