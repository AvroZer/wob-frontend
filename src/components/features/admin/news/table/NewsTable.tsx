"use client";

import { IconPlus } from "@intentui/icons";
import Link from "next/link";
import { buttonStyles, HeadingDescription } from "@/components/ui";
import { DataTable2 } from "@/components/ui/elements/DataTable2";
import { ADMIN_URL } from "@/shared/config";
import { newsColumns } from "./NewsColumn";
import { useNewsTable } from "./useNewsTable";

export function NewsTable() {
	const {
		formattedNews,
		isLoadingNews,
		newsCount,
		totalPages,
		currentPage,
		searchTerm,
		handlePageChange,
		handleSearch,
	} = useNewsTable();

	return (
		<>
			<HeadingDescription
				title={`Новости (${newsCount || 0})`}
				description="Здесь отображается список всех новостей"
				size="lg"
				rightContent={
					<Link
						href={ADMIN_URL.newsCreate()}
						className={buttonStyles({ intent: "primary" })}
					>
						<IconPlus />
						Создать
					</Link>
				}
			/>
			<DataTable2
				data={formattedNews}
				columns={newsColumns}
				filterKey="title"
				pageCount={totalPages}
				currentPage={currentPage}
				totalItems={newsCount}
				onPageChange={handlePageChange}
				onSearch={handleSearch}
				isLoading={isLoadingNews}
				searchValue={searchTerm}
			/>
		</>
	);
}
