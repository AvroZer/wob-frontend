import type { Metadata } from "next";

import { NewsCreate } from "@/components/features/admin/news/forms/NewsCreate";
import { NO_INDEX_PAGE } from "@/shared/constants";

export const metadata: Metadata = {
	title: "Создание новости",
	...NO_INDEX_PAGE,
};

export default function AdminNewsCreatePage() {
	return <NewsCreate />
}
