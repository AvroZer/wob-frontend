"use client";

import { DataTable, HeadingDescription } from "@/components/ui";
import { useGetUsers } from "@/hooks";
import { formatDate } from "@/shared/utils";
import { type IUsersColumn, usersColumns } from "./UsersColumn";

export function UsersTable() {
	const { users, isLoadingUsers } = useGetUsers();

	if (isLoadingUsers) return <div>zxc...</div>;

	const formattedUsers: IUsersColumn[] = Array.isArray(users)
		? users.map((item) => ({
				id: item.id,
				username: item.username,
				avatar: item.avatar,
				createdAt: formatDate(item.createdAt ?? ""),
				role: item.role,
			}))
		: [];

	return (
		<div>
			<HeadingDescription
				title={`Пользователи (${users?.length || 0})`}
				description="Здесь отображается список всех пользователей"
				size="lg"
			/>
			<DataTable
				data={formattedUsers}
				columns={usersColumns}
				filterKey="username"
			/>
		</div>
	);
}
