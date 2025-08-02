"use client";

import {
	IconDotsVertical,
	IconOpenLink,
	IconPencilBox,
	IconSwitchVertical,
	IconUpload,
	IconX,
} from "@intentui/icons";
import type { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
import Link from "next/link";
import { Badge, Button, Menu } from "@/components/ui";
import { usePublishNewsMutation } from "@/hooks";
import { ADMIN_URL, PUBLIC_URL } from "@/shared/config";
import type { ICategory } from "@/shared/types";
import { getMediaSource } from "@/shared/utils";

export interface INewsColumn {
	id: string;
	image: string;
	title: string;
	category: ICategory;
	createdAt: string;
	isPub: boolean;
	slug: string;
}

export const newsColumns: ColumnDef<INewsColumn>[] = [
	{
		accessorKey: "image",
		header: "",
		cell: ({ row }) => {
			const imageSrc = row.original.image
				? getMediaSource(row.original.image)
				: "/images/file.svg";

			return (
				<div className="relative size-20 rounded-md">
					<Image
						src={imageSrc}
						alt="Изображение новости"
						fill
						unoptimized={true}
						draggable={false}
						className="rounded-md object-cover"
					/>
				</div>
			);
		},
	},
	{
		accessorKey: "title",
		header: ({ column }) => {
			return (
				<Button
					intent="plain"
					onPress={() =>
						column.toggleSorting(column.getIsSorted() === "asc")
					}
				>
					Название
					<IconSwitchVertical className="ml-2 size-4" />
				</Button>
			);
		},
	},
	{
		accessorKey: "category",
		header: ({ column }) => {
			return (
				<Button
					intent="plain"
					onPress={() =>
						column.toggleSorting(column.getIsSorted() === "asc")
					}
				>
					Категория
					<IconSwitchVertical className="ml-2 size-4" />
				</Button>
			);
		},
		cell: ({ row }) => {
			return row.original.category.title;
		},
	},
	{
		accessorKey: "createdAt",
		header: ({ column }) => {
			return (
				<Button
					intent="plain"
					onPress={() =>
						column.toggleSorting(column.getIsSorted() === "asc")
					}
				>
					Дата создания
					<IconSwitchVertical className="ml-2 size-4" />
				</Button>
			);
		},
	},
	{
		accessorKey: "isPub",
		header: ({ column }) => {
			return (
				<Button
					intent="plain"
					onPress={() =>
						column.toggleSorting(column.getIsSorted() === "asc")
					}
				>
					Статус публикации
					<IconSwitchVertical className="ml-2 size-4" />
				</Button>
			);
		},
		cell: ({ row }) => {
			const isPub = row.getValue("isPub");
			return (
				<Badge intent={isPub ? "success" : "danger"}>
					{isPub ? "Опубликован" : "Не опубликован"}
				</Badge>
			);
		},
	},
	{
		accessorKey: "actions",
		header: "Действия",
		cell: ({ row }) => {
			const { publishNews } = usePublishNewsMutation();
			return (
				<Menu>
					<Button intent="plain" className="h-8 w-8 p-0">
						<IconDotsVertical className="size-4" />
					</Button>
					<Menu.Content showArrow>
						<Menu.Header
							separator
							className="flex items-center gap-x-3 p-2"
						>
							Действия
						</Menu.Header>
						<Menu.Item className="p-0">
							<Link
								href={PUBLIC_URL.news(
									row.original.category.slug,
									row.original.slug,
								)}
								target="_blank"
								className="flex items-center gap-x-2 p-2"
							>
								<IconOpenLink className="size-6" />
								<Menu.Label>Страница новости</Menu.Label>
							</Link>
						</Menu.Item>
						<Menu.Item className="p-0">
							<Link
								href={ADMIN_URL.newsEdit(row.original.id)}
								className="flex items-center gap-x-2 p-2"
							>
								<IconPencilBox className="size-6" />
								<Menu.Label>Редактировать</Menu.Label>
							</Link>
						</Menu.Item>
						<Menu.Separator />
						<Menu.Item
							className="flex cursor-pointer items-center gap-x-2 p-2"
							onAction={() => publishNews(row.original.id)}
						>
							{row.original.isPub ? (
								<IconX className="size-6" />
							) : (
								<IconUpload className="size-6" />
							)}
							<Menu.Label>
								{row.original.isPub
									? "Снять с публикации"
									: "Опубликовать"}
							</Menu.Label>
						</Menu.Item>
					</Menu.Content>
				</Menu>
			);
		},
	},
];
