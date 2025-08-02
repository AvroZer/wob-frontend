import { z } from "zod";

export const GallerySchema = z.object({
	title: z.string().min(1, { message: "Введите название" }).trim(),
	image: z.string().min(1, { message: "Загрузите изображение" }),
});

export type TypeGallerySchema = z.infer<typeof GallerySchema>;
