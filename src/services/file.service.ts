import type { AxiosProgressEvent } from "axios";
import { api } from "@/shared/api";
import { API_URL } from "@/shared/config";

class FileService {
	public async upload(
		body: FormData,
		config?: {
			onUploadProgress?: (progressEvent: AxiosProgressEvent) => void;
		},
	) {
		const { data } = await api<string>({
			url: API_URL.files("/upload"),
			method: "POST",
			data: body,
			headers: {
				"Content-Type": "multipart/form-data",
			},
			onUploadProgress: config?.onUploadProgress,
		});

		return data;
	}

	public async remove(filePath: string) {
		const { data } = await api<boolean>({
			url: API_URL.files("/remove"),
			method: "DELETE",
			params: { filePath },
		});

		return data;
	}
}

export const fileService = new FileService();
