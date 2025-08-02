"use client";

import { Skeleton } from "@/components/ui";
import { useGetCategories } from "@/hooks";
import { NewsForm } from "./NewsForm";

export function NewsCreate() {
	const { getCategories, isLoadingCategories } = useGetCategories();

	return (
		<>
			{isLoadingCategories ? (
				<>
					<div className="flex items-center justify-between">
						<Skeleton className="h-14 w-56" />
						<Skeleton className="h-9 w-9" />
					</div>
					<div className="h-full space-y-6">
						<Skeleton className="my-4 h-72 w-full" />
						<div className="mt-2 grid gap-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
							<Skeleton className="my-4 h-16 w-full" />
							<Skeleton className="my-4 h-16 w-full" />
							<Skeleton className="my-4 h-16 w-full" />
						</div>
						<Skeleton className="my-4 h-72 w-full" />
					</div>
				</>
			) : (
				<NewsForm categories={getCategories || []} />
			)}
		</>
	);
}
