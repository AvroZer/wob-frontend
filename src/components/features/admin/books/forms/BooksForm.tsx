"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import type { PropsWithChildren } from "react";
import { Controller, useForm } from "react-hook-form";
import {
	Button,
	DeleteContentModal,
	FileUpload,
	Form,
	TextField,
} from "@/components/ui";
import {
	useCreateBooksMutation,
	useDeleteBooksMutation,
	useUpdateBooksMutation,
} from "@/hooks";
import { BooksSchema, type TypeBooksSchema } from "@/schemas";
import type { IBooks } from "@/shared/types";

interface BooksForm {
	books?: IBooks;
}

export function BooksForm({ books }: PropsWithChildren<BooksForm>) {
	const { createBooks, isLoadingCreateBooks } = useCreateBooksMutation();
	const { updateBooks, isLoadingUpdateBooks } = useUpdateBooksMutation();
	const { deleteBooks, isLoadingDeleteBooks } = useDeleteBooksMutation();

	const isLoading =
		isLoadingCreateBooks || isLoadingDeleteBooks || isLoadingUpdateBooks;

	const action = books ? "Сохранить" : "Создать";

	const { control, handleSubmit } = useForm<TypeBooksSchema>({
		mode: "onChange",
		resolver: zodResolver(BooksSchema),
		values: {
			title: books?.title || "",
			book: books?.book || "",
			preview: books?.preview || "",
		},
	});

	function onSubmit(body: TypeBooksSchema) {
		if (books) {
			updateBooks({ id: books.id, body });
		} else {
			createBooks(body);
		}
	}

	return (
		<Form onSubmit={handleSubmit(onSubmit)}>
			<div className="flex flex-col space-y-4">
				<Controller
					control={control}
					name="preview"
					render={({ field, fieldState: { error } }) => (
						<FileUpload
							{...field}
							folder="books"
							label="Превью книги"
							errorMessage={error?.message}
							isDisabled={isLoading}
							onChange={field.onChange}
							value={field.value}
						/>
					)}
				/>
				<Controller
					control={control}
					name="book"
					render={({ field, fieldState: { error } }) => (
						<FileUpload
							{...field}
							folder="books"
							label="Книга"
							contentType="application/pdf"
							errorMessage={error?.message}
							isDisabled={isLoading}
							onChange={field.onChange}
							value={field.value}
							isPdf={true}
						/>
					)}
				/>
				<Controller
					control={control}
					name="title"
					render={({ field, fieldState: { error } }) => (
						<TextField
							isDisabled={isLoading}
							{...field}
							type="text"
							placeholder="Введите название книги"
							label="Название книги"
							errorMessage={error?.message}
						/>
					)}
				/>
				<Button className="w-full" type="submit">
					{action}
				</Button>
				{books && (
					<DeleteContentModal
						heading="Удаление книги"
						message="Вы уверены, что хотите удалить книгу? Это действие приведёт к необратимому удалению книги"
						onConfirm={() => deleteBooks(books.id)}
						isLoading={isLoading}
					/>
				)}
			</div>
		</Form>
	);
}
