import { IconPencilBox } from "@intentui/icons";
import Image from "next/image";
import Link from "next/link";
import type { Key } from "react-aria-components";
import { Badge, buttonStyles } from "@/components/ui";
import { ADMIN_URL } from "@/shared/config";
import type { IBooks } from "@/shared/types";
import { formatDate, getMediaSource } from "@/shared/utils";

interface BookItemProps {
	book: IBooks;
	view: Set<Key>;
}

export function BookItem({ book, view }: BookItemProps) {
	const compact = view.has("compact");
	const grid = view.has("grid");

	if (grid) {
		return (
			<div className="overflow-hidden rounded-lg border shadow-md">
				<div className="relative aspect-square">
					<Image
						src={getMediaSource(book.preview)}
						alt="Книга"
						fill
						unoptimized
						draggable={false}
						className="object-cover"
					/>
				</div>
				<div className="flex flex-col space-y-4 p-4">
					<div className="flex items-center justify-between">
						<h3 className="text-muted-fg text-sm">{book.title}</h3>
						<p className="text-muted-fg text-sm">
							{formatDate(book.createdAt ?? "")}
						</p>
					</div>
					<Link
						className={buttonStyles({ intent: "secondary" })}
						href={ADMIN_URL.booksEdit(book.id)}
					>
						<IconPencilBox />
						Изменить
					</Link>
				</div>
			</div>
		);
	}

	if (compact) {
		return (
			<div className="flex gap-x-3 overflow-hidden rounded-lg border">
				<div className="relative size-32 flex-shrink-0 overflow-hidden rounded-md">
					<Image
						src={getMediaSource(book.preview)}
						alt="Книга"
						fill
						unoptimized
						draggable={false}
						className="object-cover"
					/>
				</div>
				<div className="flex min-w-0 flex-1 flex-col gap-y-4 p-2">
					<h3 className="truncate text-sm">{book.title}</h3>
					<span>
						<Badge intent="info">
							{formatDate(book.createdAt ?? "")}
						</Badge>
					</span>
					<Link
						className={buttonStyles({
							intent: "secondary",
						})}
						href={ADMIN_URL.booksEdit(book.id)}
					>
						<IconPencilBox />
						Изменить
					</Link>
				</div>
			</div>
		);
	}
}
