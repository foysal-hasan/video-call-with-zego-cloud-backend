import { z } from "zod";


export const updateCallStatusBodySchema = z
  .object({
    userId: z.string().min(1, "ID is required").optional(),
    status: z
      .string()
      .transform((value) => value.toUpperCase())
      .pipe(
        z.enum([
          "IN_PROGRESS",
          "ENDED",
          "DECLINED",
          "CANCELLED",
          "MISSED",
          "FAILED",
        ])
      ),
  });

export type UpdateCallStatusInput = z.infer<typeof updateCallStatusBodySchema>;