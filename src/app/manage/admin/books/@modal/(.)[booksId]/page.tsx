import type { Metadata } from "next";
import { BooksEdit } from "@/components/features/admin";
import { NO_INDEX_PAGE } from "@/shared/constants";

export const metadata: Metadata = {
	title: "Редактирование книги",
	...NO_INDEX_PAGE,
};

export default function AdminBookModalPage() {
	return <BooksEdit />;
}
