import { useEffect, useState } from "react";
import { LoadingComponent } from "@/presentation/components/LoadingComponent/LoadingComponent";
import { ErrorComponent } from "@/presentation/components/ErrorComponent/ErrorComponent";
import { DoctorInformation } from "./components/DoctorInformation";
import { AdminDoctorResponse } from "@/domain/doctor/Responses/AdminDoctorResponse";
import { adminGetBySlugUseCase } from "@/domain/doctor/useCases/adminGetBySlugUseCase";
import { useParams } from "react-router-dom";

function AdminDoctorPage() {

    const { slug } = useParams();

    const [doctor, setDoctor] = useState<AdminDoctorResponse | null>();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchDoctor();
    }, []);

    const fetchDoctor = async () => {
        setLoading(true);
        setError(null);
        try {
            if (!slug) throw new Error("Slug is required");
            const response = await adminGetBySlugUseCase(slug);
            setDoctor(response.data);
        } catch (error) {
            setError('Error al obtener los datos del doctor.');
        }
        setLoading(false);
    }

    return (
        <>
            {loading ? (
                <LoadingComponent fullscreen text="Cargando datos del doctor..." />
            ) : error ? (
                <ErrorComponent fullscreen message={error} />
            ) : (
                doctor &&
                <DoctorInformation doctor={doctor} fetchDoctor={fetchDoctor} />
            )}
        </>
    )
}

export { AdminDoctorPage }