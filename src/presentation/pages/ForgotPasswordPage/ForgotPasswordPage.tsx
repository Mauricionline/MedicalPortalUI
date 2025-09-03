import { useState } from "react";
import { ForgotPasswordUseCase } from "@/domain/User/useCases/ForgotPasswordUseCase";
import { userService } from "@/infrastructure/api/userService";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setSuccess(null);
        setError(null);
        try {
            const res = await ForgotPasswordUseCase(email, userService);
            if (res.success) {
                setSuccess("Si el correo existe, recibirás instrucciones para restablecer tu contraseña.");
            } else {
                setError(res.message || "No se pudo enviar el correo de recuperación.");
            }
        } catch {
            setError("Ocurrió un error. Intenta de nuevo.");
        }
        setLoading(false);
    };

    return (
        <div className="max-w-md mx-auto py-16">
            <h2 className="text-2xl font-bold mb-6 text-blue-700">Recuperar contraseña</h2>
            <form onSubmit={handleSubmit} className="bg-white rounded shadow p-6 space-y-4">
                <div>
                    <label className="block mb-1 font-medium">Correo electrónico</label>
                    <input
                        type="email"
                        className="w-full border rounded px-3 py-2"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                        disabled={loading}
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                    disabled={loading}
                >
                    {loading ? "Enviando..." : "Enviar instrucciones"}
                </button>
                {success && <div className="text-green-600 text-sm">{success}</div>}
                {error && <div className="text-red-600 text-sm">{error}</div>}
            </form>
        </div>
    );
}