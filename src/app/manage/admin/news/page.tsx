import type { Metadata } from "next";

import { NewsTable } from "@/components/features/admin";
import { NO_INDEX_PAGE } from "@/shared/constants";

export const metadata: Metadata = {
	title: "Новости",
	...NO_INDEX_PAGE,
};

export default function AdminNewsPage() {
	return <NewsTable />
}
