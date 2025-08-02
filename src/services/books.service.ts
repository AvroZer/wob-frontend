import type { TypeBooksSchema } from "@/schemas";
import { api } from "@/shared/api";
import { API_URL } from "@/shared/config";
import type { IBooks } from "@/shared/types";

class BooksService {
	public async getAll() {
		const { data } = await api<IBooks[]>({
			url: API_URL.books(),
			method: "GET",
		});

		return data;
	}

	public async getById(id: string) {
		const { data } = await api<IBooks>({
			url: API_URL.books(`/${id}`),
			method: "GET",
		});

		return data;
	}

	public async create(body: TypeBooksSchema) {
		const { data } = await api<IBooks>({
			url: API_URL.books(),
			method: "POST",
			data: body,
		});

		return data;
	}

	public async update(id: string, body: TypeBooksSchema) {
		const { data } = await api<IBooks>({
			url: API_URL.books(`/${id}`),
			method: "PATCH",
			data: body,
		});

		return data;
	}

	public async delete(id: string) {
		const { data } = await api<boolean>({
			url: API_URL.books(`/${id}`),
			method: "DELETE",
		});

		return data;
	}
}

export const booksService = new BooksService();
