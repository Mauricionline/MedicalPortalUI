import { useEffect, useState } from "react";
import { SpecialtyModal } from "./components/SpecialtyModal";
import { getSpecialtiesWithMedicsUseCase } from "@/domain/specialty/useCases/getSpecialtiesWithMedicsUseCase";
import { GetSpecializationWithMedicsResponse } from "@/domain/specialty/Responses/GetSpecializationWithMedicsResponse";
import { createSpecialtyUseCase } from "@/domain/specialty/useCases/createSpecialtyUseCase";
import { updateSpecialtyUseCase } from "@/domain/specialty/useCases/updateSpecialtyUseCase";
import { CreateSpecializationResource } from "@/domain/specialty/Resources/CreateSpecializationResource";
import { UpdateSpecializationResource } from "@/domain/specialty/Resources/UpdateSpecializationResource";

type Specialty = {
    id: number;
    name: string;
};

export default function SpecialtiesAdminPage() {
    const [specialties, setSpecialties] = useState<GetSpecializationWithMedicsResponse[]>([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [editSpecialty, setEditSpecialty] = useState<Specialty | null>(null);

    const fetchSpecialties = async () => {
        const data = await getSpecialtiesWithMedicsUseCase();
        setSpecialties(data);
    };

    const handleCreate = async (name: string) => {
        const data: CreateSpecializationResource = { name };
        await createSpecialtyUseCase(data) as GetSpecializationWithMedicsResponse;
        fetchSpecialties();
    };

    const handleUpdate = async (id: number, name: string) => {
        const data: UpdateSpecializationResource = { id, name };
        await updateSpecialtyUseCase(data);
        fetchSpecialties();
    };

    useEffect(() => {
        fetchSpecialties();
    }, []);

    return (
        <div className="max-w-3xl mx-auto py-10 px-4">
            <h2 className="text-3xl font-semibold mb-8 text-highlight text-center">
                Administrar Especialidades
            </h2>

            <div className="mb-6 flex justify-end">
                <button
                    onClick={() => {
                        setEditSpecialty(null);
                        setModalOpen(true);
                    }}
                    className="bg-green-600 text-white px-5 py-2 rounded-md hover:bg-green-700 transition-colors shadow"
                >
                    Crear especialidad
                </button>
            </div>

            <div className="overflow-hidden rounded-lg shadow-md">
                <table className="min-w-full divide-y divide-gray-200 bg-white">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Especialidad</th>
                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Médicos</th>
                            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {specialties.map((s) => (
                            <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 text-sm text-gray-800">{s.name}</td>
                                <td className="px-6 py-4 text-sm text-gray-800">{s.doctorCount}</td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => {
                                            setEditSpecialty(s);
                                            setModalOpen(true);
                                        }}
                                        className="bg-blue-500 text-white px-4 py-1.5 rounded-md hover:bg-blue-600 transition-colors shadow-sm"
                                    >
                                        Editar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {modalOpen && (
                <SpecialtyModal
                    onClose={() => setModalOpen(false)}
                    onSubmit={async (name) => {
                        if (editSpecialty) {
                            await handleUpdate(editSpecialty.id, name);
                        } else {
                            await handleCreate(name);
                        }
                        setModalOpen(false);
                    }}
                    initialName={editSpecialty?.name}
                />
            )}
        </div>
    );
}
