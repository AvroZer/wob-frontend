import type { Metadata } from "next";
import { CategoryTable } from "@/components/features/admin";
import { NO_INDEX_PAGE } from "@/shared/constants";

export const metadata: Metadata = {
	title: "Категории",
	...NO_INDEX_PAGE,
};

export default function AdminCategoryPage() {
	return <CategoryTable />;
}
