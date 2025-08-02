"use client";

import { IconSearch } from "@intentui/icons";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { Button, SearchField } from "@/components/ui";
import { PUBLIC_URL } from "@/shared/config";

export function Search() {
	const [searchTerm, setSearchTerm] = useState("");

	const { push } = useRouter();

	function onSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();

		if (searchTerm.trim()) {
			push(PUBLIC_URL.results(searchTerm));
		} else {
			return;
		}
	}

	return (
		<search className="hidden w-full justify-self-center lg:block">
			<form className="relative flex items-center" onSubmit={onSubmit}>
				<SearchField
					placeholder="Поиск..."
					value={searchTerm}
					onChange={(value: string) => setSearchTerm(value)}
					className="w-full"
				/>
				<Button
					size="sq-lg"
					type="submit"
					className="absolute right-0 rounded-l-none"
				>
					<IconSearch className="size-6" />
				</Button>
			</form>
		</search>
	);
}
