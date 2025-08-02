import type { TypeCategoriesSchema } from "@/schemas";
import { api } from "@/shared/api";
import { API_URL } from "@/shared/config";
import type { ICategory } from "@/shared/types";

class CategoriesService {
	public async getAll() {
		const { data } = await api<ICategory[]>({
			url: API_URL.categories(),
			method: "GET",
		});

		return data;
	}

	public async getBySlug(slug: string) {
		const { data } = await api<ICategory>({
			url: API_URL.categories(`/by-slug/${slug}`),
			method: "GET",
		});

		return data;
	}

	public async getById(id: string) {
		const { data } = await api<ICategory>({
			url: API_URL.categories(`/${id}`),
			method: "GET",
		});

		return data;
	}

	public async create(body: TypeCategoriesSchema) {
		const { data } = await api<boolean>({
			url: API_URL.categories(),
			method: "POST",
			data: body,
		});

		return data;
	}
}

export const categoriesService = new CategoriesService();
