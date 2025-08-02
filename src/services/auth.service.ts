import type {
	TypeCreateAccountSchema,
	TypeLoginSchema,
	TypeNewPasswordSchema,
	TypeResetPasswordSchema,
} from "@/schemas";
import { api } from "@/shared/api";
import { API_URL } from "@/shared/config";
import type { IUser } from "@/shared/types";

class AuthService {
	public async me() {
		const { data } = await api<IUser>({
			url: API_URL.account("/me"),
			method: "GET",
		});

		return data;
	}

	public async create(body: TypeCreateAccountSchema) {
		const { data } = await api<boolean>({
			url: API_URL.account("/create"),
			method: "POST",
			data: body,
		});

		return data;
	}

	public async verify(token: string) {
		const { data } = await api<boolean>({
			url: API_URL.verification("/verify"),
			method: "POST",
			data: { token },
		});

		return data;
	}

	public async login(body: TypeLoginSchema) {
		const response = await api<IUser>({
			url: API_URL.session("/login"),
			method: "POST",
			data: body,
		});

		return response.data;
	}

	public async resetPassword(body: TypeResetPasswordSchema) {
		const { data } = await api({
			url: API_URL.password("/reset"),
			method: "POST",
			data: body,
		});

		return data;
	}

	public async newPassword(body: TypeNewPasswordSchema, token: string) {
		const { data } = await api({
			url: API_URL.password("/new-password"),
			method: "POST",
			data: { ...body, token },
		});

		return data;
	}

	public async logout() {
		const { data } = await api<boolean>({
			url: API_URL.session("/logout"),
			method: "POST",
		});

		return data;
	}

	public async clearSessionCookie() {
		const { data } = await api<boolean>({
			url: API_URL.session("/clear"),
			method: "POST",
		});

		return data;
	}

	public async getSessions() {
		const { data } = await api({
			url: API_URL.session("/sessions"),
			method: "GET",
		});

		return data;
	}

	public async getCurrentSessions() {
		const { data } = await api({
			url: API_URL.session("/current"),
			method: "GET",
		});

		return data;
	}
}

export const authService = new AuthService();
