import { z } from "zod";


export const getTokenSchema = z.object({
  roomId: z.string().uuid("A valid room ID is required").optional(),
});

export type GetTokenInput = z.infer<typeof getTokenSchema>;
