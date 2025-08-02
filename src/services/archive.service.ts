import type { TypeArchiveSchema } from "@/schemas";
import { api } from "@/shared/api";
import { API_URL } from "@/shared/config";
import type { IArchive } from "@/shared/types";

class ArchiveService {
	public async getAll() {
		const { data } = await api<IArchive[]>({
			url: API_URL.archive(),
			method: "GET",
		});

		return data;
	}

	public async getById(id: string) {
		const { data } = await api<IArchive>({
			url: API_URL.archive(`/${id}`),
			method: "GET",
		});

		return data;
	}

	public async create(body: TypeArchiveSchema) {
		const { data } = await api<IArchive>({
			url: API_URL.archive(),
			method: "POST",
			data: body,
		});

		return data;
	}

	public async update(id: string, body: TypeArchiveSchema) {
		const { data } = await api<IArchive>({
			url: API_URL.archive(`/${id}`),
			method: "PATCH",
			data: body,
		});

		return data;
	}

	public async delete(id: string) {
		const { data } = await api<boolean>({
			url: API_URL.archive(`/${id}`),
			method: "DELETE",
		});

		return data;
	}
}

export const archiveService = new ArchiveService();
