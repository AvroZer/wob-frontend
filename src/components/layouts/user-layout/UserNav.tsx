import { PUBLIC_URL } from "@/shared/config";
import type { RouteItem } from "@/shared/types";
import { NavigationItem } from "./NavigationItem";

const routes: RouteItem[] = [
	{
		label: "Новости",
		href: PUBLIC_URL.categories("news"),
	},
	{
		label: "Мир Байкала",
		href: PUBLIC_URL.categories("mir-bajkala"),
	},
	{
		label: "Многоликая Бурятия",
		href: PUBLIC_URL.categories("mnogolikaya-buryatiya"),
	},
	{
		label: "Пилюля",
		href: PUBLIC_URL.categories("pilyulya"),
	},
	{
		label: "Ушкан",
		href: PUBLIC_URL.categories("ushkan"),
	},
	{
		label: "Галерея",
		href: PUBLIC_URL.gallery(),
	},
	{
		label: "Архив",
		href: PUBLIC_URL.archive(),
	},
	{
		label: "Книги",
		href: PUBLIC_URL.books(),
	},
	{
		label: "О нас",
		href: PUBLIC_URL.aboutUs(),
	},
	{
		label: "Прайс-лист",
		href: PUBLIC_URL.priceList(),
	},
];

export function UserNav() {
	return (
		<nav className="w-full bg-bg h-[55px]">
			<ul className="flex w-full h-full">
				{routes.map(route => (
					<NavigationItem key={route.href} route={route} />
				))}
			</ul>
		</nav>
	);
}
