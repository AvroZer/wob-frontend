export const API_URL = {
	root: (url = "") => `${url ? url : ""}`,

	account: (url = "") => API_URL.root(`account${url}`),
	session: (url = "") => API_URL.root(`session${url}`),
	verification: (url = "") => API_URL.root(`verification${url}`),
	password: (url = "") => API_URL.root(`password${url}`),
	profile: (url = "") => API_URL.root(`profile${url}`),
	users: (url = "") => API_URL.root(`users${url}`),

	news: (url = "") => API_URL.root(`news${url}`),
	categories: (url = "") => API_URL.root(`categories${url}`),
	books: (url = "") => API_URL.root(`books${url}`),
	gallery: (url = "") => API_URL.root(`gallery${url}`),
	archive: (url = "") => API_URL.root(`archive${url}`),
	comments: (url = "") => API_URL.root(`comments${url}`),
	files: (url = "") => API_URL.root(`files${url}`),
};
