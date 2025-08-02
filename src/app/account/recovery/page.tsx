import { ResetPasswordForm } from "@/components/features/auth";
import { NO_INDEX_PAGE } from "@/shared/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Сброс пароля",
	...NO_INDEX_PAGE,
};

export default function AccountResetPasswordPage() {
	return <ResetPasswordForm />;
}
