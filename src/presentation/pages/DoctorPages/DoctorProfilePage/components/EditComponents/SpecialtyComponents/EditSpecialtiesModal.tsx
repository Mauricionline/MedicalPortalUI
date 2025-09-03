import { useEffect, useState } from "react";
import { DoctorSpecializationResponse } from "@/domain/DoctorSpecialization/Responses/DoctorSpecializationResponse";
import { SpecializationResponse } from "@/domain/specialty/Responses/SpecializationResponse";
import { addDoctorSpecializationUseCase } from "@/domain/doctor/useCases/addDoctorSpecializationUseCase";
import { removeDoctorSpecializationUseCase } from "@/domain/doctor/useCases/removeDoctorSpecializationUseCase";
import { X } from "lucide-react";
import { getSpecialtiesUseCase } from "@/domain/specialty/useCases/getSpecialtiesUseCase";

export default function EditSpecialtiesModal({
    doctorId,
    initialServices,
}: {
    doctorId: number;
    initialServices: DoctorSpecializationResponse[];
}) {
    const [specialties, setSpecialties] = useState<DoctorSpecializationResponse[]>(initialServices);
    const [allSpecializations, setAllSpecializations] = useState<SpecializationResponse[]>([]);
    const [selectedSpecializationId, setSelectedSpecializationId] = useState<string>("");
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);

    useEffect(() => {
        fetchSpecializations();
    }, []);

    // Cargar todas las especialidades disponibles
    const fetchSpecializations = async () => {
        try {
            const res = await getSpecialtiesUseCase();
            setAllSpecializations(res.data);
        } catch {
            setAllSpecializations([]);
        }
    };

    // Agregar especialidad al doctor
    const handleAddSpecialty = async () => {
        if (!selectedSpecializationId) return;
        setLoading(true);
        setApiError(null);
        try {
            await addDoctorSpecializationUseCase({
                doctorId,
                specializationId: Number(selectedSpecializationId),
            });
            const addedSpecialty = allSpecializations.find(s => s.id === Number(selectedSpecializationId));
            if (addedSpecialty) {
                await fetchSpecializations();
                setSpecialties([
                    ...specialties,
                    {
                        id: addedSpecialty.id,
                        specialization: addedSpecialty,
                    }
                ]);
            }
            setSelectedSpecializationId("");
            setLoading(false);
        } catch (e: any) {
            setApiError(e?.response?.data?.message || "Error al agregar especialidad");
            setLoading(false);
        }
    };

    // Eliminar especialidad del doctor
    const handleDelete = async (specializationId: number) => {
        setLoading(true);
        setApiError(null);
        try {
            await removeDoctorSpecializationUseCase({
                doctorId,
                specializationId,
            });
            setSpecialties(specialties.filter(s => s.specialization.id !== specializationId));
            setLoading(false);
        } catch (e: any) {
            setApiError(e?.response?.data?.message || "Error al eliminar especialidad");
            setLoading(false);
        }
    };

    // Especialidades que el doctor aún NO tiene
    const availableSpecializations = allSpecializations.filter(
        s => !specialties.some(ds => ds.specialization.id === s.id)
    );

    return (
        <div>
            <div className="mb-4">
                <label className="block font-medium mb-1">Agregar especialidad</label>
                <div className="flex gap-2">
                    <select
                        className="w-full border rounded px-3 py-2"
                        value={selectedSpecializationId}
                        onChange={e => setSelectedSpecializationId(e.target.value)}
                        disabled={loading}
                    >
                        <option value="">Selecciona una especialidad</option>
                        {availableSpecializations.map(spec => (
                            <option key={spec.id} value={spec.id}>
                                {spec.name}
                            </option>
                        ))}
                    </select>
                    <button
                        className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                        onClick={handleAddSpecialty}
                        disabled={loading || !selectedSpecializationId}
                        type="button"
                    >
                        Agregar
                    </button>
                </div>
            </div>
            {apiError && (
                <div className="text-red-600 text-sm mb-2">{apiError}</div>
            )}
            <div className="space-y-4">
                {specialties.map((spec) => (
                    <div key={spec.id} className="border rounded p-4 bg-gray-50 flex justify-between items-center relative">
                        <div>
                            <div className="font-semibold">{spec.specialization.name}</div>
                        </div>
                        <button
                            className="text-red-500 hover:text-red-700"
                            onClick={() => handleDelete(spec.specialization.id)}
                            disabled={loading}
                            title="Eliminar"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}