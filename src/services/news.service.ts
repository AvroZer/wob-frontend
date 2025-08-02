import type { TypeNewsSchema } from "@/schemas";
import { api } from "@/shared/api";
import { API_URL } from "@/shared/config";
import type { INews, INewsResponse, IQueryParams } from "@/shared/types";

class NewsService {
	public async getAll(queryParams?: IQueryParams) {
		const { data } = await api<INewsResponse>({
			url: API_URL.news(),
			method: "GET",
			params: queryParams,
		});

		return data;
	}

	public async getBySlug(slug: string) {
		const { data } = await api<INews>({
			url: API_URL.news(`/by-slug/${slug}`),
			method: "GET",
		});

		return data;
	}

	public async getById(id: string) {
		const { data } = await api<INews>({
			url: API_URL.news(`/${id}`),
			method: "GET",
		});

		return data;
	}

	public async getSimilar(slug: string) {
		const { data } = await api<INews[]>({
			url: API_URL.news(`/similar/${slug}`),
			method: "GET",
		});

		return data;
	}

	public async publish(id: string) {
		const { data } = await api<boolean>({
			url: API_URL.news(`/publish/${id}`),
			method: "PATCH",
		});

		return data;
	}

	public async create(body: TypeNewsSchema) {
		const { data } = await api<INews>({
			url: API_URL.news(),
			method: "POST",
			data: body,
		});

		return data;
	}

	public async update(id: string, body: TypeNewsSchema) {
		const { data } = await api<INews>({
			url: API_URL.news(`/${id}`),
			method: "PATCH",
			data: body,
		});

		return data;
	}

	public async delete(id: string) {
		const { data } = await api<boolean>({
			url: API_URL.news(`/${id}`),
			method: "DELETE",
		});

		return data;
	}
}

export const newsService = new NewsService();
