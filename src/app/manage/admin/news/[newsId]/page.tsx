import type { Metadata } from "next";

import { NewsEdit } from "@/components/features/admin";
import { NO_INDEX_PAGE } from "@/shared/constants";

export const metadata: Metadata = {
	title: "Редактирование новости",
	...NO_INDEX_PAGE,
};

export default function AdminNewsEditPage() {
	return <NewsEdit />
}
