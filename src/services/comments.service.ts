import type { TypeCommentsSchema } from "@/schemas";
import { api } from "@/shared/api";
import { API_URL } from "@/shared/config";
import type { IComments } from "@/shared/types";

class CommentsService {
	public async getAll(slug: string) {
		const response = await api.get<IComments[]>(
			API_URL.comments(`/${slug}`)
		);

		return response;
	}

	public async getById(id: string) {
		const response = await api.get<IComments>(API_URL.comments(`/${id}`));

		return response;
	}

	public async create(slug: string, body: TypeCommentsSchema) {
		const response = await api.post<IComments>(
			API_URL.comments(`/${slug}`),
			body
		);

		return response;
	}

	public async delete(id: string) {
		const response = await api.delete<boolean>(API_URL.comments(`/${id}`));

		return response;
	}
}

export const commentsService = new CommentsService();
