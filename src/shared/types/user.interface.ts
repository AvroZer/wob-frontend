export interface IUser {
	id: string;
	username: string;
	email: string;
	avatar: string;
	role: UserRole;
	createdAt: string;
}

export const UserRole = {
	USER: "USER",
	ADMIN: "ADMIN",
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];
