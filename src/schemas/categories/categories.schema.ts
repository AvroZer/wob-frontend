import { z } from "zod";

export const categoriesSchema = z.object({
	title: z.string().min(1, { message: "Введите название" }).trim(),
	description: z.string().min(1, { message: "Введите описание" }).trim(),
	image: z.string().min(1, { message: "Загрузите изображение" }),
});

export type TypeCategoriesSchema = z.infer<typeof categoriesSchema>;
