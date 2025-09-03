import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from './components/LoginForm';
import { useAuthStore } from "@/infrastructure/storage/authStore";

const LoginPage = () => {
    const navigate = useNavigate();
    const { user, token } = useAuthStore();

    useEffect(() => {
        if (user && token) {
            navigate("/", { replace: true });
        }
    }, [user, token, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
                <h1 className="text-2xl font-bold text-center mb-6 bg-blue-600 text-white p-2 rounded">Inicia sesión</h1>
                <LoginForm />
            </div>
        </div>
    );
};

export default LoginPage;
