"use client";

import { IconArrowRight } from "@intentui/icons";
import Link from "next/link";
import { Skeleton } from "@/components/ui";
import { PUBLIC_URL } from "@/shared/config";
import type { INews } from "@/shared/types";
import { formatDate } from "@/shared/utils";
import { NewsImage } from "./NewsImage";

interface NewsCardProps {
	news: INews;
}

export function NewsCard({ news }: NewsCardProps) {
	return (
		<li className="list-none">
			<article className="flex h-full flex-col overflow-hidden rounded-lg border transition-shadow hover:shadow-md">
				<div className="relative h-full w-full">
					<Link
						title={news.title}
						href={PUBLIC_URL.news(news.category.slug, news.slug)}
					>
						<NewsImage url={news.image} />
					</Link>
				</div>
				<div className="flex flex-grow flex-col p-4">
					<h3 className="card_title font-semibold">{news.title}</h3>
					<p className="my-4 line-clamp-3 font-medium text-muted-fg text-sm">
						{news.annotation}
					</p>
					<div className="mt-auto flex items-center justify-between">
						<Link
							href={PUBLIC_URL.news(
								news.category.slug,
								news.slug,
							)}
							className="flex items-center gap-x-2 rounded-md border p-2 duration-200 hover:bg-secondary data-hovered:bg-secondary data-pressed:bg-secondary"
						>
							Подробнее <IconArrowRight />
						</Link>
						<p>{formatDate(news.createdAt ?? "")}</p>
					</div>
				</div>
			</article>
		</li>
	);
}

export function NewsCardSkeleton() {
	return (
		<li>
			<article className="flex h-full flex-col overflow-hidden rounded-lg border">
				<div className="relative h-full w-full">
					<Skeleton className="h-full w-full" />
				</div>
				<div className="flex flex-grow flex-col p-4">
					<Skeleton className="mb-2 h-6 w-3/4" />
					<div className="my-4 space-y-2">
						<Skeleton className="h-4 w-full" />
						<Skeleton className="h-4 w-full" />
						<Skeleton className="h-4 w-2/3" />
					</div>
					<div className="mt-auto flex items-center justify-between">
						<Skeleton className="h-10 w-32" />
						<Skeleton className="h-5 w-20" />
					</div>
				</div>
			</article>
		</li>
	);
}
