import Image from "next/image";
import Link from "next/link";
import type { PropsWithChildren } from "react";
import { Button, Card } from "@/components/ui";
import { PUBLIC_URL } from "@/shared/config";

interface AuthWrapperProps {
	heading: string;
	backButtonLabel?: string;
	backButtonHref?: string;
}

export function AuthWrapper({
	children,
	heading,
	backButtonLabel,
	backButtonHref,
}: PropsWithChildren<AuthWrapperProps>) {
	return (
		<div className="flex h-svh items-center justify-center">
			<Card className="w-[500px]">
				<Card.Header className="flex-col items-center justify-center gap-y-4">
					<Link className="flex justify-center" href={PUBLIC_URL.home()}>
						<Image
							src="/images/favicon.svg"
							alt="Мир Байкала"
							width={100}
							height={100}
						/>
					</Link>
					<Card.Title>{heading}</Card.Title>
				</Card.Header>
				<Card.Content>{children}</Card.Content>
				<Card.Footer className="-mt-2">
					{backButtonLabel && backButtonHref && (
						<Button intent="outline" className="w-full">
							<Link className="w-full" href={backButtonHref}>
								{backButtonLabel}
							</Link>
						</Button>
					)}
				</Card.Footer>
			</Card>
		</div>
	);
}
