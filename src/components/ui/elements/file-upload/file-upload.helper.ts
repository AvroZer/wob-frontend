import { FaRegFilePdf } from "react-icons/fa6";
import { LuFile, LuFileImage } from "react-icons/lu";

export function getFileIcon(mimeType: string) {
	if (mimeType.startsWith("image/")) return LuFileImage;
	if (mimeType.startsWith("application/pdf")) return FaRegFilePdf;
	return LuFile;
}

export function formatFileSize(bytes: number) {
	if (bytes === 0) return "0 байт";
	const k = 1024;
	const sizes = ["б", "Кб", "Мб", "Гб"];
	const i = Math.floor(Math.log(bytes) / Math.log(k));
	return `${parseFloat((bytes / k ** i).toFixed(1))} ${sizes[i]}`;
}
