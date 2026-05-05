import { Router } from "express";

import * as callLogController from "./call-log.controller.ts";

const callLogRouter = Router();

callLogRouter.post(
  "/",
  callLogController.createCallLog
);

callLogRouter.patch(
  "/:id/status",
  callLogController.updateCallStatus
);

callLogRouter.get("/", callLogController.getMyCallLogs);

export default callLogRouter;