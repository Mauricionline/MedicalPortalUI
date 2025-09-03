import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ResetPasswordUseCase } from "@/domain/User/useCases/ResetPasswordUseCase";
import { userService } from "@/infrastructure/api/userService";

export default function ResetPasswordPage() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        if (!token) {
            setError("Token inválido o faltante.");
            return;
        }

        if (!email) {
            setError("El correo es obligatorio.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Las contraseñas no coinciden.");
            return;
        }

        if (password.length < 6) {
            setError("La contraseña debe tener al menos 6 caracteres.");
            return;
        }

        setLoading(true);

        try {
            const res = await ResetPasswordUseCase(email, token, password, userService);
            if (res.success) {
                setSuccess("Tu contraseña ha sido restablecida exitosamente.");
            } else {
                setError(res.message || "No se pudo restablecer la contraseña.");
            }
        } catch (err: any) {
            setError("Ocurrió un error. Intenta de nuevo.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto py-16">
            <h2 className="text-2xl font-bold mb-6 text-blue-700 text-center">
                Cambiar contraseña
            </h2>
            <form
                onSubmit={handleSubmit}
                className="bg-white rounded shadow p-6 space-y-4"
            >
                {success && (
                    <div className="text-green-600 text-center text-sm">
                        {success}
                    </div>
                )}
                {error && (
                    <div className="text-red-600 text-center text-sm">{error}</div>
                )}

                <div>
                    <label
                        htmlFor="email"
                        className="block mb-1 font-medium"
                    >
                        Correo electrónico
                    </label>
                    <input
                        id="email"
                        type="email"
                        className="w-full border rounded px-3 py-2"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={loading}
                    />
                </div>

                <div>
                    <label
                        htmlFor="password"
                        className="block mb-1 font-medium"
                    >
                        Nueva contraseña
                    </label>
                    <input
                        id="password"
                        type="password"
                        className="w-full border rounded px-3 py-2"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        disabled={loading}
                    />
                </div>

                <div>
                    <label
                        htmlFor="confirmPassword"
                        className="block mb-1 font-medium"
                    >
                        Confirmar nueva contraseña
                    </label>
                    <input
                        id="confirmPassword"
                        type="password"
                        className="w-full border rounded px-3 py-2"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        disabled={loading}
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                    disabled={loading}
                >
                    {loading ? "Enviando..." : "Enviar"}
                </button>
            </form>
        </div>
    );
}
