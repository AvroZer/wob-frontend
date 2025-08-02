import type { Metadata } from "next";

import { VerifyAccountForm } from "@/components/features/auth";
import { PUBLIC_URL } from "@/shared/config";
import { NO_INDEX_PAGE } from "@/shared/constants";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
	title: "Подтверждение аккаунта",
	...NO_INDEX_PAGE,
};

type AccountVerifyPageProps = {
	searchParams: Promise<{ token: string }>;
};

export default async function AccountVerifyPage({
	searchParams,
}: AccountVerifyPageProps) {
	const { token } = await searchParams;

	if (!token) {
		return redirect(PUBLIC_URL.create());
	}

	return <VerifyAccountForm />;
}
