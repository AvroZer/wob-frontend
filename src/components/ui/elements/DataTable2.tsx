"use client";

import { IconArrowLeft, IconArrowRight } from "@intentui/icons";
import {
	type ColumnDef,
	type ColumnFiltersState,
	flexRender,
	getCoreRowModel,
	getFilteredRowModel,
	getSortedRowModel,
	type SortingState,
	useReactTable,
} from "@tanstack/react-table";
import { useRef, useState } from "react";
import { cn } from "@/shared/utils";
import { Badge } from "../common/Badge";
import { Button, buttonStyles } from "../common/Button";
import { Card } from "../common/Card";
import { SearchField } from "../common/SearchField";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "../common/Table2";

interface DataTableProps<TData, TValue> {
	columns: ColumnDef<TData, TValue>[];
	data: TData[];
	filterKey?: string;
	pageCount?: number;
	currentPage?: number;
	totalItems?: number;
	onPageChange?: (page: number) => void;
	onSearch?: (searchTerm: string) => void;
	isLoading?: boolean;
	isFetching?: boolean;
	searchValue?: string;
}

export function DataTable2<TData, TValue>({
	columns,
	data,
	filterKey,
	pageCount = 1,
	currentPage = 1,
	totalItems = 0,
	onPageChange,
	onSearch,
	isLoading = false,
	isFetching,
	searchValue = "",
}: DataTableProps<TData, TValue>) {
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const prevPageRef = useRef<number>(currentPage);

	const table = useReactTable({
		data,
		columns,
		pageCount,
		state: {
			sorting,
			columnFilters,
			pagination: {
				pageIndex: currentPage - 1,
				pageSize: data.length,
			},
		},
		onSortingChange: setSorting,
		onColumnFiltersChange: setColumnFilters,
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		manualPagination: true,
		manualFiltering: true,
	});

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const handleSearch = (value: string) => {
		onSearch?.(value);
		// Прокручиваем вверх при поиске
		scrollToTop();
	};

	const handlePageChange = (newPage: number) => {
		// Сохраняем текущую страницу перед изменением
		prevPageRef.current = currentPage;

		onPageChange?.(newPage);

		// Прокручиваем вверх только если действительно сменилась страница
		if (newPage !== currentPage) {
			scrollToTop();
		}
	};

	return (
		<>
			{filterKey && (
				<div className="flex items-center py-4">
					<SearchField
						placeholder="Поиск..."
						value={searchValue}
						onChange={handleSearch}
						className="max-w-sm"
						isDisabled={isLoading}
					/>
				</div>
			)}
			<Card className="p-0">
				<Table>
					<TableHeader>
						{table.getHeaderGroups().map((headerGroup) => (
							<TableRow key={headerGroup.id}>
								{headerGroup.headers.map((header) => {
									return (
										<TableHead key={header.id}>
											{header.isPlaceholder
												? null
												: flexRender(
														header.column.columnDef
															.header,
														header.getContext(),
													)}
										</TableHead>
									);
								})}
							</TableRow>
						))}
					</TableHeader>
					<TableBody>
						{isLoading ? (
							<TableRow>
								<TableCell
									colSpan={columns.length}
									className="h-24 text-center"
								>
									Загрузка...
								</TableCell>
							</TableRow>
						) : table.getRowModel().rows?.length ? (
							table.getRowModel().rows.map((row) => (
								<TableRow
									key={row.id}
									data-state={
										row.getIsSelected() && "selected"
									}
								>
									{row.getVisibleCells().map((cell) => (
										<TableCell
											key={cell.id}
											className={cn(
												"px-5",
												isFetching && "opacity-50",
											)}
										>
											{flexRender(
												cell.column.columnDef.cell,
												cell.getContext(),
											)}
										</TableCell>
									))}
								</TableRow>
							))
						) : (
							<TableRow>
								<TableCell
									colSpan={columns.length}
									className="h-24 text-center"
								>
									Нет результатов.
								</TableCell>
							</TableRow>
						)}
					</TableBody>
				</Table>
			</Card>
			<div className="flex items-center justify-between py-4">
				<div className="text-gray-500 text-sm">Всего: {totalItems}</div>
				<div className="flex items-center space-x-2">
					<Button
						intent="outline"
						size="sm"
						onClick={() => handlePageChange(currentPage - 1)}
						isDisabled={currentPage <= 1 || isLoading}
					>
						<IconArrowLeft />
					</Button>
					<Badge
						shape="square"
						intent="secondary"
						className={buttonStyles({ intent: "outline" })}
					>
						{currentPage} из {pageCount}
					</Badge>
					<Button
						intent="outline"
						size="sm"
						onClick={() => handlePageChange(currentPage + 1)}
						isDisabled={currentPage >= pageCount || isLoading}
					>
						<IconArrowRight />
					</Button>
				</div>
			</div>
		</>
	);
}
