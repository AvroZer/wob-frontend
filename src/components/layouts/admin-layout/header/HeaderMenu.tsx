"use client";

import { IconLogin } from "@intentui/icons";
import Link from "next/link";
import { Button } from "@/components/ui";
import { useAuth } from "@/hooks";
import { PUBLIC_URL } from "@/shared/config";
import { ProfileMenu } from "./ProfileMenu";

export function HeaderMenu() {
	const { isAuthenticated } = useAuth();

	return (
		<div className="gap-x-4 justify-self-end">
			{isAuthenticated ? (
				<ProfileMenu />
			) : (
				<>
					<Link href={PUBLIC_URL.login()}>
						<Button>
							<IconLogin className="size-6" />
							Войти
						</Button>
					</Link>
				</>
			)}
		</div>
	);
}
