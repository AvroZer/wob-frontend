import type { IUser } from "./user.interface";

export interface IComments {
	id: string;
	text: string;
	parentId: string;
	children: IComments[];
	user: IUser;
}
