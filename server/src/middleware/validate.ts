import type { NextFunction, Request, Response } from "express";
import { z } from "zod";

const cityPattern = /^[\p{L}\p{M}\s.'-]{2,80}$/u;

export const cityQuerySchema = z.object({
  city: z
    .string()
    .trim()
    .min(2, "City must contain at least 2 characters.")
    .max(80, "City is too long.")
    .regex(cityPattern, "City contains unsupported characters.")
});

export const locationQuerySchema = z.object({
  lat: z.coerce.number().min(-90).max(90),
  lon: z.coerce.number().min(-180).max(180)
});

export function validateQuery<T extends z.ZodTypeAny>(schema: T) {
  return (req: Request, _res: Response, next: NextFunction) => {
    req.query = schema.parse(req.query) as Request["query"];
    next();
  };
}
