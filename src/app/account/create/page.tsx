import { CreateAccountForm } from "@/components/features/auth";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Создание аккаунта",
};

export default function AccountCreatePage() {
	return <CreateAccountForm />;
}
