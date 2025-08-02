import { LuSearchX } from "react-icons/lu";

export function EmptyState() {
	return (
		<div className="flex h-[75vh] w-full flex-col items-center justify-center">
			<LuSearchX className="size-20 text-muted-fg" />
			<h1 className="mt-6 font-semibold text-2xl">Ничего не найдено</h1>
		</div>
	);
}
