"use client";

import {
	IconDotsVertical,
	IconPencilBox,
	IconSwitchVertical,
} from "@intentui/icons";
import type { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
import Link from "next/link";
import { Button, Menu } from "@/components/ui";
import { ADMIN_URL } from "@/shared/config";
import { getMediaSource } from "@/shared/utils";

export interface ICategoriesColumn {
	id: string;
	image: string;
	title: string;
	description: string;
	createdAt: string;
}

export const categoriesColumns: ColumnDef<ICategoriesColumn>[] = [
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
						alt="Изображение категории"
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
		accessorKey: "actions",
		header: "Действия",
		cell: ({ row }) => {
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
								href={ADMIN_URL.categoryEdit(row.original.id)}
								className="flex items-center gap-x-2 p-2"
							>
								<IconPencilBox className="size-6" />
								<Menu.Label>Редактировать</Menu.Label>
							</Link>
						</Menu.Item>
					</Menu.Content>
				</Menu>
			);
		},
	},
];
