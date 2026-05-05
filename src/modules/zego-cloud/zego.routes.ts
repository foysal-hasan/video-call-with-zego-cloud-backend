import { Router } from "express";

import { requireAuth } from "../../middlewares/auth.middleware.js";
import { getToken } from "./zego.controller.ts";



export const zegoRouter = Router();

zegoRouter.post("/token", requireAuth, getToken);

