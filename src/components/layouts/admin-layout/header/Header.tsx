import { HeaderMenu } from "./HeaderMenu";
import { Logo } from "./Logo";
import { Search } from "./Search";

export function Header() {
	return (
		<header className="grid grid-cols-3 h-full items-center gap-x-4 bg-bg border-b px-4">
			<Logo />
			<Search />
			<HeaderMenu />
		</header>
	);
}
