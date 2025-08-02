"use client";

import { IconArrowLeft, IconArrowRight } from "@intentui/icons";
import {
	type ColumnDef,
	type ColumnFiltersState,
	flexRender,
	getCoreRowModel,
	getFilteredRowModel,
	getPaginationRowModel,
	getSortedRowModel,
	type SortingState,
	useReactTable,
} from "@tanstack/react-table";
import { useState } from "react";
import { Button } from "../common/Button";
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
	filterKey: string;
}

export function DataTable<TData, TValue>({
	columns,
	data,
	filterKey,
}: DataTableProps<TData, TValue>) {
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

	const table = useReactTable({
		data,
		columns,
		getCoreRowModel: getCoreRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		onSortingChange: setSorting,
		getSortedRowModel: getSortedRowModel(),
		onColumnFiltersChange: setColumnFilters,
		getFilteredRowModel: getFilteredRowModel(),
		state: {
			sorting,
			columnFilters,
		},
	});

	return (
		<>
			{filterKey && (
				<div className="flex items-center py-4">
					<SearchField
						placeholder="Поиск..."
						value={
							(table
								.getColumn(filterKey)
								?.getFilterValue() as string) ?? ""
						}
						onChange={(value: string) =>
							table.getColumn(filterKey)?.setFilterValue(value)
						}
						className="max-w-sm"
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
						{table.getRowModel().rows?.length ? (
							table.getRowModel().rows.map((row) => (
								<TableRow
									key={row.id}
									data-state={
										row.getIsSelected() && "selected"
									}
								>
									{row.getVisibleCells().map((cell) => (
										<TableCell
											className="px-5"
											key={cell.id}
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
									Ничего не найдено
								</TableCell>
							</TableRow>
						)}
					</TableBody>
				</Table>
			</Card>
			<div className="flex items-center justify-end space-x-2 py-4">
				<Button
					intent="outline"
					size="sm"
					onPress={() => table.previousPage()}
					isDisabled={!table.getCanPreviousPage()}
				>
					<IconArrowLeft />
				</Button>
				<Button
					intent="outline"
					size="sm"
					onPress={() => table.nextPage()}
					isDisabled={!table.getCanNextPage()}
				>
					<IconArrowRight />
				</Button>
			</div>
		</>
	);
}
