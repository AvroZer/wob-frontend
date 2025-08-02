import type { INews } from "./news.interface";

export interface ICategory {
	id: string;
	title: string;
	slug: string;
	description: string;
	image: string;
	news: INews[];
	createdAt: string;
}
