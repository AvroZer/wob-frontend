import type { Metadata } from "next";

import { UsersTable } from "@/components/features/admin";
import { NO_INDEX_PAGE } from "@/shared/constants";

export const metadata: Metadata = {
	title: "Пользователи",
	...NO_INDEX_PAGE,
};

export default function AdminUsersPage() {
	return <UsersTable />;
}
