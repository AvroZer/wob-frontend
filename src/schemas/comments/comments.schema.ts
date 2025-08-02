import { z } from "zod";

export const CommentsSchema = z.object({
	text: z.string().min(1, { message: "Введите комментарий" }).trim(),
	parentId: z.string().nullable().optional(),
});

export type TypeCommentsSchema = z.infer<typeof CommentsSchema>;
