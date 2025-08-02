import { z } from "zod";

export const ArchiveSchema = z.object({
	title: z.string().min(1, { message: "Введите название" }).trim(),
	image: z.string().min(1, { message: "Загрузите изображение архива" }),
});

export type TypeArchiveSchema = z.infer<typeof ArchiveSchema>;
