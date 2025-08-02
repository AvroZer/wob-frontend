import type { Metadata } from "next";

import { UserSettings } from "@/components/features/user";
import { NO_INDEX_PAGE } from "@/shared/constants";

export const metadata: Metadata = {
	title: "Настройки",
	...NO_INDEX_PAGE,
};

export default function SettingsPage() {
	return <UserSettings />
}
