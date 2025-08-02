import { z } from "zod";

export const NewsSchema = z.object({
	title: z.string().min(1, { message: "Введите название" }).trim(),
	annotation: z.string().min(1, { message: "Введите аннотацию" }).trim(),
	description: z.string().min(1, { message: "Введите описание" }).trim(),
	image: z.string().min(1, { message: "Загрузите изображение" }),
	categoryId: z.string().min(1, { message: "Выберите категорию" }),
});

export type TypeNewsSchema = z.infer<typeof NewsSchema>;
