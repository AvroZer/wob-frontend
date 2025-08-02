import {
	IconArchive,
	IconBook,
	IconFolderPaper,
	IconFolders,
	IconGallery,
	IconPerson,
} from "@intentui/icons";
import { ADMIN_URL } from "@/shared/config";
import type { RouteItem } from "@/shared/types";
import { SidebarItem } from "./SidebarItem";

const routes: RouteItem[] = [
	{
		label: "Новости",
		href: ADMIN_URL.news(),
		icons: IconFolderPaper,
	},
	{
		label: "Книги",
		href: ADMIN_URL.books(),
		icons: IconBook,
	},
	{
		label: "Галерея",
		href: ADMIN_URL.gallery(),
		icons: IconGallery,
	},
	{
		label: "Архив",
		href: ADMIN_URL.archive(),
		icons: IconArchive,
	},
	{
		label: "Категории",
		href: ADMIN_URL.category(),
		icons: IconFolders,
	},
	{
		label: "Пользователи",
		href: ADMIN_URL.users(),
		icons: IconPerson,
	},
];

export function AdminNav() {
	return (
		<nav>
			<ul className="space-y-2 px-2 pt-4 lg:pt-0">
				{routes.map((route) => (
					<SidebarItem key={route.href} route={route} />
				))}
			</ul>
		</nav>
	);
}
