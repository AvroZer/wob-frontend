import type { TypeGallerySchema } from "@/schemas";
import { api } from "@/shared/api";
import { API_URL } from "@/shared/config";
import type { IGallery } from "@/shared/types";

class GalleryService {
	public async getAll() {
		const { data } = await api<IGallery[]>({
			url: API_URL.gallery(),
			method: "GET",
		});

		return data;
	}

	public async getById(id: string) {
		const { data } = await api<IGallery>({
			url: API_URL.gallery(`/${id}`),
			method: "GET",
		});

		return data;
	}

	public async create(body: TypeGallerySchema) {
		const { data } = await api<IGallery>({
			url: API_URL.gallery(),
			method: "POST",
			data: body,
		});

		return data;
	}

	public async update(id: string, body: TypeGallerySchema) {
		const { data } = await api<IGallery>({
			url: API_URL.gallery(`/${id}`),
			method: "PATCH",
			data: body,
		});

		return data;
	}

	public async delete(id: string) {
		const { data } = await api<boolean>({
			url: API_URL.gallery(`/${id}`),
			method: "DELETE",
		});

		return data;
	}
}

export const galleryService = new GalleryService();
