import { z } from "zod";
import { base } from "../__core/app";
import { db } from "../database";
import * as schema from "../database/schema";

export const reservations = {
  create: base
    .input(
      z.object({
        name: z.string().min(1),
        email: z.string().email(),
        phone: z.string().min(4),
        date: z.string().min(1),
        time: z.string().min(1),
        guests: z.number().int().min(1).max(30),
        notes: z.string().optional(),
      }),
    )
    .handler(async ({ input }) => {
      const [row] = await db
        .insert(schema.reservations)
        .values(input)
        .returning();
      return row;
    }),
};

export const contact = {
  create: base
    .input(
      z.object({
        name: z.string().min(1),
        email: z.string().email(),
        message: z.string().min(1),
      }),
    )
    .handler(async ({ input }) => {
      const [row] = await db
        .insert(schema.contactMessages)
        .values(input)
        .returning();
      return row;
    }),
};
