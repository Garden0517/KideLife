import React from "react";
import { Menu, User, X } from "lucide-react";
import { cn } from "@/utils";

const HeaderLayout = () => {
	const [isDrawerOpen, setDrawerOpen] = React.useState(false);

	return (
		<>
			<header className="flex h-14 items-center justify-between bg-neutral-900 px-4 text-white">
				<div className="flex items-center space-x-2">
					<button className="p-1" onClick={() => setDrawerOpen(true)}>
						<Menu size={20} />
					</button>
				</div>

				<h1 className="text-sm font-light">
					우리아이 <span className="font-semibold">Life</span>
				</h1>

				<button className="p-1">
					<User size={20} />
				</button>
			</header>

			<div
				className={cn(
					"fixed left-0 top-0 z-50 h-full w-64 transform bg-white shadow-lg transition-transform duration-300",
					isDrawerOpen ? "translate-x-0" : "-translate-x-full",
				)}
			>
				<div className="flex items-center justify-between border-b p-4">
					<span className="font-semibold">화면 선택</span>
					<button onClick={() => setDrawerOpen(false)}>
						<X size={20} />
					</button>
				</div>

				<nav className="flex flex-col space-y-2 p-4">
					<a href="/" className="hover:text-blue-600">
						홈
					</a>
				</nav>
			</div>

			{isDrawerOpen && (
				<div
					className="fixed inset-0 z-40 bg-black bg-opacity-30"
					onClick={() => setDrawerOpen(false)}
				/>
			)}
		</>
	);
};

export default HeaderLayout;
