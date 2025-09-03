import { DoctorListResponse } from "@/domain/doctor/Responses/GetDoctorResponse";
import { getDoctorByUserIdUseCase } from "@/domain/doctor/useCases/getDoctorByUserIdUseCase";
import { useAuthStore } from "@/infrastructure/storage/authStore";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

export default function MainDoctorPage() {
    const { user } = useAuthStore();
    const [doctor, setDoctor] = useState<DoctorListResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchDoctorId = async () => {
            if (user && user.id) {
                try {
                    const response = await getDoctorByUserIdUseCase(user.id);
                    if (!response.success) {
                        throw new Error(response.message || "Error al obtener el doctor");
                    }
                    const data = response.data;
                    setDoctor(data);
                } catch (err: any) {
                    setError(err.message || "Ocurrió un error inesperado");
                } finally {
                    setLoading(false);
                }
            } else {
                setLoading(false);
                setError("Usuario no autenticado");
            }
        };

        fetchDoctorId();
    }, [user]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-600 border-solid"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-2xl mx-auto py-10 text-red-600 text-center">
                <p className="text-lg font-semibold">{error}</p>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto py-10">
            <h1 className="text-3xl font-bold mb-6 text-blue-700">Settings</h1>
            {
                doctor &&
                <div className="space-y-4">
                    <NavLink
                        to={`/doctor/${doctor.fullName.split(' ').join('-')}/${doctor.id}`}
                        className="block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors text-lg font-medium"
                    >
                        Ver Perfil
                    </NavLink>
                    <NavLink
                        to="/admin/specialties"
                        className="block bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition-colors text-lg font-medium"
                    >
                        Administrar Horario
                    </NavLink>
                </div>
            }
        </div>
    );
}
