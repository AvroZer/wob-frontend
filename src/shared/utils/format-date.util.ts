const months = [
	"января",
	"февраля",
	"марта",
	"апреля",
	"мая",
	"июня",
	"июля",
	"августа",
	"сентября",
	"октября",
	"ноября",
	"декабря",
];

export function formatDate(dateString: string | Date, includeTime = false) {
	const date = new Date(dateString);

	const day = date.getDate();
	const monthIndex = date.getMonth();
	const year = date.getFullYear();

	const hours = date.getHours().toString().padStart(2, "0");
	const minutes = date.getMinutes().toString().padStart(2, "0");

	let formattedDate = `${day} ${months[monthIndex]} ${year}`;

	if (includeTime) {
		formattedDate += `, ${hours}:${minutes}`;
	}

	return formattedDate;
}
