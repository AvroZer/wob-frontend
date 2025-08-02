"use client";

import { IconSwitchVertical } from "@intentui/icons";
import type { ColumnDef } from "@tanstack/react-table";
import { Avatar, Badge, Button } from "@/components/ui";
import type { ColumnMeta } from "@/components/ui/elements/DataTable";
import { UserRole } from "@/shared/types";
import { getMediaSource } from "@/shared/utils";

export interface IUsersColumn {
	id: string;
	username: string;
	avatar: string;
	role: string;
	createdAt: string;
}

export const usersColumns: ColumnDef<IUsersColumn>[] = [
	{
		accessorKey: "image",
		header: "",
		meta: {
			isRowHeader: true,
		} as ColumnMeta,
		cell: ({ row }) => {
			return (
				<Avatar
					size="xl"
					draggable={false}
					src={getMediaSource(row.original.avatar)}
					initials={row.original?.username[0]}
				/>
			);
		},
	},
	{
		accessorKey: "username",
		header: ({ column }) => {
			return (
				<Button
					intent="plain"
					onPress={() =>
						column.toggleSorting(column.getIsSorted() === "asc")
					}
				>
					Имя пользователя
					<IconSwitchVertical className="ml-2 size-4" />
				</Button>
			);
		},
	},
	{
		accessorKey: "role",
		header: ({ column }) => {
			return (
				<Button
					intent="plain"
					onPress={() =>
						column.toggleSorting(column.getIsSorted() === "asc")
					}
				>
					Роль
					<IconSwitchVertical className="ml-2 size-4" />
				</Button>
			);
		},
		cell: ({ row }) => {
			const role = row.getValue("role");
			return (
				<Badge intent={role === UserRole.ADMIN ? "danger" : "success"}>
					{role === UserRole.ADMIN ? "Админ" : "Пользователь"}
				</Badge>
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
					Дата регистрации
					<IconSwitchVertical className="ml-2 size-4" />
				</Button>
			);
		},
	},
];
