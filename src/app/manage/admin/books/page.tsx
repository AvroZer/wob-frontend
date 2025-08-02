import type { Metadata } from "next";
import { BooksList } from "@/components/features/admin";
import { NO_INDEX_PAGE } from "@/shared/constants";

export const metadata: Metadata = {
	title: "Книги",
	...NO_INDEX_PAGE,
};

export default function AdminBooksPage() {
	return <BooksList />;
}
