import { z } from "zod";

export const BooksSchema = z.object({
	title: z.string().min(1, { message: "Введите название" }).trim(),
	book: z.string().min(1, { message: "Загрузите книгу" }),
	preview: z.string().min(1, { message: "Загрузите превью книги" }),
});

export type TypeBooksSchema = z.infer<typeof BooksSchema>;
