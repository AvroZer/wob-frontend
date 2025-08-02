import type { Metadata } from "next";

import { NO_INDEX_PAGE } from "@/shared/constants";

export const metadata: Metadata = {
	title: "Админ-панель",
	...NO_INDEX_PAGE,
};

export default function Page() {
	return <div>Админ-панель</div>;
}
