"use client";

import { IconLoader } from "@intentui/icons";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useVerificationMutation } from "@/hooks";
import { AuthWrapper } from "../AuthWrapper";

export function VerifyAccountForm() {
	const { verification } = useVerificationMutation();

	const searchParams = useSearchParams();
	const token = searchParams.get("token") ?? "";

	useEffect(() => {
		verification(token);
	}, [token, verification]);

	return (
		<AuthWrapper heading="Подтверждение аккаунта">
			<div className="flex items-center justify-center">
				<IconLoader className="animate-spin" />
			</div>
		</AuthWrapper>
	);
}
