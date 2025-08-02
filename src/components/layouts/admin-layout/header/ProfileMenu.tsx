"use client";

import {
    IconLoader,
    IconLogout,
    IconPerson,
    IconShield,
} from "@intentui/icons";
import Link from "next/link";
import { Avatar, Menu, ThemeSwitcher } from "@/components/ui";
import { useCurrent, useLogoutMutation } from "@/hooks";
import { ADMIN_URL, DASHBOARD_URL } from "@/shared/config";
import { UserRole } from "@/shared/types";
import { getMediaSource } from "@/shared/utils/get-media-source.util";

export function ProfileMenu() {
	const { profile, isLoadingProfile } = useCurrent();

	const { logout } = useLogoutMutation();

	return isLoadingProfile ? (
		<IconLoader className="size-6 animate-spin text-muted-fg" />
	) : (
		<Menu>
			<Menu.Trigger className="cursor-pointer">
				<Avatar
					size="large"
					src={getMediaSource(profile?.avatar)}
					initials={profile?.username[0]}
				/>
			</Menu.Trigger>
			<Menu.Content showArrow>
				<Menu.Header
					separator
					className="flex items-center gap-x-3 p-2"
				>
					<Avatar
						size="large"
						src={getMediaSource(profile?.avatar)}
						initials={profile?.username[0]}
					/>
					<h2 className="font-medium text-fg text-lg">
						{profile?.username}
					</h2>
					<ThemeSwitcher />
				</Menu.Header>
				<Menu.Item className="w-full p-0">
					<Link
						href={DASHBOARD_URL.settings()}
						className="flex w-full items-center gap-x-2 p-2"
					>
						<IconPerson className="size-6" />
						<Menu.Label>Личный кабинет</Menu.Label>
					</Link>
				</Menu.Item>
				{profile?.role === UserRole.ADMIN && (
					<Menu.Item className="w-full p-0">
						<Link
							href={ADMIN_URL.news()}
							className="flex w-full items-center gap-x-2 p-2"
						>
							<IconShield className="size-6" />
							<Menu.Label>Админ-панель</Menu.Label>
						</Link>
					</Menu.Item>
				)}
				<Menu.Separator />
				<Menu.Item className="w-full p-0" isDanger onAction={logout}>
					<Link
						href={ADMIN_URL.news()}
						className="flex w-full items-center gap-x-2 p-2"
					>
						<IconLogout className="size-6" />
						<Menu.Label>Выйти</Menu.Label>
					</Link>
				</Menu.Item>
			</Menu.Content>
		</Menu>
	);
}
