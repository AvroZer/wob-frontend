import { NewPasswordForm } from "@/components/features/auth";
import { NO_INDEX_PAGE } from "@/shared/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Восстановление пароля",
	...NO_INDEX_PAGE,
};

export default function AccountNewPasswordPage() {
	return <NewPasswordForm />;
}
