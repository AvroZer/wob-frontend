import { LoginForm } from "@/components/features/auth";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Вход в аккаунт",
};

export default function AccountLoginPage() {
	return <LoginForm />;
}
