"use client";

import { IconLoader } from "@intentui/icons";
import { EditContentModal } from "@/components/ui";
import { useGetBookById } from "@/hooks";
import { BooksForm } from "./BooksForm";

export function BooksEdit() {
	const { getBookById, isLoadingBooksById } = useGetBookById();

	if (isLoadingBooksById) {
		return (
			<EditContentModal
				modalId="BOOK"
				title="Редактирование книги"
				description="Изменить данные о книге"
			>
				<div className="flex items-center justify-center p-36">
					<IconLoader className="size-6 animate-spin" />
				</div>
			</EditContentModal>
		);
	}

	if (!getBookById) {
		return (
			<EditContentModal
				modalId="BOOK"
				title="Редактирование книги"
				description="Изменить данные о книге"
			>
				<div className="flex items-center justify-center p-36 text-xl">
					Книга не найдена
				</div>
			</EditContentModal>
		);
	}

	return (
		<EditContentModal
			modalId="BOOK"
			title="Редактирование книги"
			description="Изменить данные о книге"
		>
			<BooksForm books={getBookById} />
		</EditContentModal>
	);
}
