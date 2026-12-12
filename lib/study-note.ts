import { z } from "zod";

export const studyNoteSchema = z.object({
  content: z.string().max(50_000),
});

export const studyNoteTopicIdSchema = z.string().uuid();
