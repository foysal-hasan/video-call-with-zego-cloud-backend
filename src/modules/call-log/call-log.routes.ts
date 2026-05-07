import { Router } from "express";

import * as callLogController from "./call-log.controller.ts";
import { requireAuth } from "../../middlewares/auth.middleware.ts";

const callLogRouter = Router();

callLogRouter.post(
  "/",
  requireAuth,
  callLogController.createCallLog
);

callLogRouter.patch(
  "/:id/status",
    requireAuth,
  callLogController.updateCallStatus
);

callLogRouter.get("/", requireAuth, callLogController.getMyCallLogs);

export default callLogRouter;