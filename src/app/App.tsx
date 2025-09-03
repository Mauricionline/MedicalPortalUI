import { RouterProvider } from "react-router-dom";
import { router } from "./router/Router";
import { useEffect } from "react";
import { AuthMeUseCase } from "@/domain/User/useCases/AuthMeUseCase";
import { useAuthStore } from "@/infrastructure/storage/authStore";

function App() {
	const isLoading = useAuthStore((state) => state.isLoading);
	const setLoading = useAuthStore((state) => state.setLoading);

	useEffect(() => {
		authenticate();
	}, []);

	const authenticate = async () => {
		const token = localStorage.getItem("token");
		if (!token) {
			setLoading(false);
			return;
		}
		try {
			const res = await AuthMeUseCase(token);
			useAuthStore.getState().getUser(res);
		} catch {
			// Si falla, puedes hacer logout o manejar errores
		} finally {
			setLoading(false);
		}
	};

	if (isLoading) {
		return <div className="flex items-center justify-center h-screen">Cargando...</div>;
	}

	return <RouterProvider router={router} />;
}


export default App;
