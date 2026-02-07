import { BrowserRouter, Route, Routes } from "react-router-dom";

import HeaderLayout from "@/layouts/HeaderLayout";

export const Router = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<HeaderLayout />}>
					<Route path="/" element={<div>홈</div>} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
};
