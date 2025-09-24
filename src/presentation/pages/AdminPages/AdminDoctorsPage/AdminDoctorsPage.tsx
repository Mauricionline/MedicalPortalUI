import { useEffect, useState } from "react"
import { DoctorsList } from "./components/DoctorsList"
import { DoctorListResponse } from "@/domain/doctor/Responses/GetDoctorResponse"
import { getAllDoctorsUseCase } from "@/domain/doctor/useCases/getAllDoctorsUseCase";
import { LoadingComponent } from "@/presentation/components/LoadingComponent/LoadingComponent";
import { ErrorComponent } from "@/presentation/components/ErrorComponent/ErrorComponent";

function AdminDoctorsPage() {

    const [doctors, setDoctors] = useState<DoctorListResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchDoctors();
    }, []);
    
    const fetchDoctors = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await getAllDoctorsUseCase();
            setDoctors(response.data);
        } catch (error) {
            setError('Error al obtener los doctores.');
        }
        setLoading(false);
    }

    return (
        <>
            {loading ? (
                <LoadingComponent fullscreen text="Cargando doctores..." />
            ) : error ? (
                <ErrorComponent fullscreen message={error} />
            ) : (
                <DoctorsList doctors={doctors} />
            )}
        </>
    )
}

export { AdminDoctorsPage }