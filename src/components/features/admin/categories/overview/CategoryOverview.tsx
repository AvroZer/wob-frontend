import Image from "next/image";
import { HeadingDescription } from "@/components/ui";
import type { ICategory } from "@/shared/types";
import { getMediaSource } from "@/shared/utils";
import { NewsList } from "../../news/list/NewsList";

interface CategoryOverviewProps {
	category: ICategory;
}

export function CategoryOverview({ category }: CategoryOverviewProps) {
	return (
		<div className="space-y-8">
			<div className="gap-x-6 lg:flex lg:items-center lg:space-y-6">
				<Image
					src={getMediaSource(category.image) || ""}
					alt={category.title}
					width={256}
					height={320}
					unoptimized={true}
					draggable={false}
					className="rounded-xl object-cover"
				/>
				<HeadingDescription
					title={category.title}
					description={category.description ?? ""}
					size="xl"
				/>
			</div>
			<NewsList news={category.news} />
		</div>
	);
}
