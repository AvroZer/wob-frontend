import { PUBLIC_URL } from "@/shared/config";
import Image from "next/image";
import Link from "next/link";

export function Logo() {
	return (
		<Link
			href={PUBLIC_URL.home()}
			className="flex items-center gap-x-4 transition-opacity hover:opacity-75 justify-self-start"
		>
			<Image src="/images/favicon.svg" alt="" width={75} height={75} />
			<div className="hidden lg:block leading-tight">
				<h1 className="text-xl font-semibold tracking-wider text-fg">
					Мир Байкала
				</h1>
				<p className="text-sm text-muted-fg">
					Научно-популярный журнал
				</p>
			</div>
		</Link>
	);
}
