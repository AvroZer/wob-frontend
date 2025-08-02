import type { Metadata } from "next";
import { ArchiveEdit } from "@/components/features/admin";
import { NO_INDEX_PAGE } from "@/shared/constants";

export const metadata: Metadata = {
	title: "Редактирование архива",
	...NO_INDEX_PAGE,
};

export default function AdminArchiveModalPage() {
	return <ArchiveEdit />;
}
