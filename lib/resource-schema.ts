import { z } from "zod";

export const resourceSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Resource title is required.")
    .max(100, "Title cannot exceed 100 characters."),
  url: z
    .string()
    .trim()
    .min(1, "Resource URL is required.")
    .url("Please enter a valid URL.")
    .max(2048, "URL cannot exceed 2048 characters."),
});

export type ResourceInput = z.infer<typeof resourceSchema>;