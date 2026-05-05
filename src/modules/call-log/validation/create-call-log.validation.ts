import { z } from "zod";

const idSchema = z.string().min(1, "ID is required");

export const createCallLogBodySchema = z
  .object({
    callerId: idSchema.optional(),
    calleeId: idSchema,
    zegoRoomId: z.string().min(1, "zegoRoomId is required"),

    callType: z
      .string()
      .transform((value) => value.toUpperCase())
      .pipe(z.enum(["AUDIO", "VIDEO"])),
  });

export type CreateCallLogInput = z.infer<typeof createCallLogBodySchema>;