"use client";

import parse from "html-react-parser";
import Image from "next/image";
import { Separator } from "react-aria-components";
import { Badge } from "@/components/ui";
import type { INews } from "@/shared/types";
import { formatDate, getMediaSource } from "@/shared/utils";
import { NewsSimilar } from "./NewsSimilar";

interface NewsProps {
	news: INews;
}
export function News({ news }: NewsProps) {
	return (
		<div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
			<div className="mx-auto grid max-w-full grid-cols-1 gap-8 md:grid-cols-[3fr_1fr]">
				<div className="overflow-hidden rounded-lg border-1 shadow-md">
					<div className="relative h-[620px]">
						<Image
							src={getMediaSource(news.image)}
							alt={news.title}
							className="h-full w-full object-cover"
							fill
							unoptimized
							draggable={false}
						/>
					</div>
					<Separator />
					<div className="p-6">
						<div className="my-2 flex items-center justify-between text-muted-fg text-sm">
							<Badge intent="primary">
								{news.category.title.toUpperCase()}
							</Badge>
							<Badge intent="primary">
								Опубликовано: {formatDate(news.createdAt)}
							</Badge>
						</div>
						<h1 className="mb-4 font-bold text-3xl text-muted-fg">
							{news.title}
						</h1>
						<p className="mb-6 text-lg text-muted-fg">
							{news.annotation}
						</p>
						<div className="text-pretty text-base text-muted-fg leading-relaxed">
							{parse(news.description)}
						</div>
					</div>
				</div>

				<div className="sticky top-[150px] hidden self-start md:block">
					<NewsSimilar slug={news.slug} />
				</div>
				{/* <NewsComments news={news} /> */}
			</div>
		</div>
	);
}
