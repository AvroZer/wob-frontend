import type {
	TypeChangePasswordSchema,
	TypeChangeUserInfoSchema,
	TypeUploadFileSchema,
} from "@/schemas";
import { api } from "@/shared/api";
import { API_URL } from "@/shared/config";
import type { ISessionMetadata, IUser } from "@/shared/types";

class UserService {
	public async getAll() {
		const { data } = await api<IUser[]>({
			url: API_URL.users(),
			method: "GET",
		});

		return data;
	}

	public async changeAvatar(body: TypeUploadFileSchema) {
		if (!body.file) {
			throw new Error("Файл обязателен");
		}

		const formData = new FormData();
		formData.append("file", body.file);

		const response = await api.post<boolean>(
			API_URL.profile("/upload-avatar"),
			formData,
		);

		return response;
	}

	public async deleteAvatar() {
		const { data } = await api<boolean>({
			url: API_URL.profile("/delete-avatar"),
			method: "DELETE",
		});

		return data;
	}

	public async changeUserInfo(body: TypeChangeUserInfoSchema) {
		const { data } = await api<boolean>({
			url: API_URL.profile("/user-info"),
			method: "PATCH",
			data: body,
		});

		return data;
	}

	public async changePassword(body: TypeChangePasswordSchema) {
		const { data } = await api<boolean>({
			url: API_URL.account("/change-password"),
			method: "POST",
			data: body,
		});

		return data;
	}

	public async currentSession() {
		const { data } = await api<ISessionMetadata>({
			url: API_URL.session("/current"),
			method: "GET",
		});

		return data;
	}

	public async sessions() {
		const { data } = await api<ISessionMetadata[]>({
			url: API_URL.session("/sessions"),
			method: "GET",
		});

		return data;
	}

	public async deleteSession(id: string) {
		const { data } = await api<boolean>({
			url: API_URL.session(`/${id}`),
			method: "DELETE",
		});

		return data;
	}
}

export const userService = new UserService();
