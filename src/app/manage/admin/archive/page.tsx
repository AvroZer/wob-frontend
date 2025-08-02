import type { Metadata } from "next";

import { ArchiveList } from "@/components/features/admin";
import { NO_INDEX_PAGE } from "@/shared/constants";

export const metadata: Metadata = {
	title: "Архив",
	...NO_INDEX_PAGE,
};

export default function AdminArchivesPage() {
	return <ArchiveList />;
}
