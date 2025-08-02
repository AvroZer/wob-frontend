import type { ICategory } from "./category.interface";

export interface INews {
	id: string;
	title: string;
	annotation: string;
	description: string;
	image: string;
	isPub: boolean;
	category: ICategory;
	createdAt: string;
	slug: string;
}

export interface IPagination {
	totalItems: number;
	totalPages: number;
	currentPage: number;
	hasMore: boolean;
	hasPreviousPage: boolean;
}

export interface INewsResponse {
	news: INews[];
	pagination: IPagination;
}
