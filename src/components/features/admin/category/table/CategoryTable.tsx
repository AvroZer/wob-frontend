"use client";

import { IconPlus } from "@intentui/icons";
import Link from "next/link";
import {
	buttonStyles,
	DataTable,
	EmptyState,
	HeadingDescription,
} from "@/components/ui";
import { useGetCategories } from "@/hooks";
import { ADMIN_URL } from "@/shared/config";
import { formatDate } from "@/shared/utils";
import { categoriesColumns, type ICategoriesColumn } from "./CategoryColumn";

export function CategoryTable() {
	const { getCategories, isLoadingCategories } = useGetCategories();

	if (isLoadingCategories) return <div>zxc...</div>;

	if (!getCategories) return <EmptyState />;

	const formattedCategories = getCategories.map(
		(item: ICategoriesColumn) => ({
			id: item.id,
			image: item.image,
			title: item.title,
			description: item.description,
			createdAt: formatDate(item.createdAt),
		}),
	);

	return (
		<>
			<HeadingDescription
				title={`Категории (${getCategories.length || 0})`}
				description="Здесь отображается список всех категорий"
				size="lg"
				rightContent={
					<Link
						href={ADMIN_URL.category()}
						className={buttonStyles({ intent: "primary" })}
					>
						<IconPlus />
						Создать
					</Link>
				}
			/>
			<DataTable
				data={formattedCategories}
				columns={categoriesColumns}
				filterKey="title"
			/>
		</>
	);
}
