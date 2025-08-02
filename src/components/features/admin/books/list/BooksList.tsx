"use client";

import { useState } from "react";
import type { Key } from "react-aria-components";
import { LuLayoutGrid, LuRows2 } from "react-icons/lu";
import {
	CreateContentModal,
	EmptyState,
	HeadingDescription,
	Skeleton,
	ToggleGroup,
	ToggleGroupItem,
} from "@/components/ui";
import { useGetBooks } from "@/hooks";
import { BooksForm } from "../forms/BooksForm";
import { BookItem } from "./BookItem";

export function BooksList() {
	const { books, isLoadingBooks } = useGetBooks();
	const [view, setView] = useState(new Set<Key>(["grid"]));

	if (isLoadingBooks) {
		return (
			<div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
				{Array.from({ length: 12 }, (_, index) => (
					<div
						// biome-ignore lint/suspicious/noArrayIndexKey: <static>
						key={index}
						className="overflow-hidden rounded-lg border shadow-md"
					>
						<Skeleton className="h-96 w-full bg-primary/10" />
						<div className="p-4">
							<Skeleton className="mb-2 h-6 w-3/4 bg-primary/10" />
							<Skeleton className="h-4 w-1/2 bg-primary/10" />
						</div>
					</div>
				))}
			</div>
		);
	}

	if (!books || books.length === 0) {
		return (
			<>
				<div className="mb-6 flex items-center justify-between">
					<HeadingDescription
						title="Книги"
						description="Здесь отображаются все книги"
						size="lg"
					/>
					<CreateContentModal modalId="BOOK" title="Создание книги">
						<BooksForm />
					</CreateContentModal>
				</div>
				<EmptyState />
			</>
		);
	}

	return (
		<>
			<div className="mb-6 flex items-center justify-between">
				<HeadingDescription
					title={`Книги (${books.length || 0})`}
					description="Здесь отображаются все книги"
					size="lg"
				/>
				<CreateContentModal modalId="BOOK" title="Создание книги">
					<BooksForm />
				</CreateContentModal>
			</div>
			<div className="flex justify-end">
				<ToggleGroup
					defaultSelectedKeys={view}
					selectedKeys={view}
					onSelectionChange={setView}
					className="mb-2"
					selectionMode="single"
				>
					<ToggleGroupItem id="grid">
						<LuLayoutGrid />
						Сетка
					</ToggleGroupItem>
					<ToggleGroupItem id="compact">
						<LuRows2 />
						Компактный
					</ToggleGroupItem>
				</ToggleGroup>
			</div>
			<div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
				{books.length > 0 ? (
					books.map((book) => (
						<BookItem view={view} key={book.id} book={book} />
					))
				) : (
					<EmptyState />
				)}
			</div>
		</>
	);
}
