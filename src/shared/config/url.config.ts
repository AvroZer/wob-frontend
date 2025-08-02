export const PUBLIC_URL = {
	root: (url = "") => `${url ? url : ""}`,

	home: () => PUBLIC_URL.root("/"),
	results: (searchTerm = "") =>
		PUBLIC_URL.root(`/results?searchTerm=${searchTerm}`),

	news: (category = "", slug = "") =>
		PUBLIC_URL.root(`/category/${category}/${slug}`),
	categories: (slug = "") => PUBLIC_URL.root(`/category/${slug}`),
	gallery: () => PUBLIC_URL.root("/gallery"),
	archive: () => PUBLIC_URL.root("/archive"),
	books: () => PUBLIC_URL.root("/books"),
	aboutUs: () => PUBLIC_URL.root("/about-us"),
	priceList: () => PUBLIC_URL.root("/price-list"),

	account: (url = "") => PUBLIC_URL.root(`/account${url}`),
	create: () => PUBLIC_URL.account("/create"),
	login: () => PUBLIC_URL.account("/login"),
	recovery: () => PUBLIC_URL.account("/recovery"),
};

export const DASHBOARD_URL = {
	root: (url = "") => `/dashboard${url ? url : ""}`,

	settings: () => DASHBOARD_URL.root("/settings"),
};

export const ADMIN_URL = {
	root: (url = "") => `/manage${url ? url : ""}`,

	admin: (url = "") => ADMIN_URL.root(`/admin${url}`),

	news: (url = "") => ADMIN_URL.admin(`/news${url}`),
	newsCreate: () => ADMIN_URL.news("/create"),
	newsEdit: (id = "") => ADMIN_URL.news(`/${id}`),

	books: (url = "") => ADMIN_URL.admin(`/books${url}`),
	booksEdit: (id = "") => ADMIN_URL.books(`/${id}`),

	category: (url = "") => ADMIN_URL.admin(`/category${url}`),
	categoryCreate: () => ADMIN_URL.category("/create"),
	categoryEdit: (id = "") => ADMIN_URL.category(`/${id}`),

	gallery: (url = "") => ADMIN_URL.admin(`/gallery${url}`),
	galleryEdit: (id = "") => ADMIN_URL.gallery(`/${id}`),

	archive: (url = "") => ADMIN_URL.admin(`/archive${url}`),
	archiveEdit: (id = "") => ADMIN_URL.archive(`/${id}`),

	users: (url = "") => ADMIN_URL.admin(`/users${url}`),
};
