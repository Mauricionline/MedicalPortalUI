import { useState } from "react";
import { EducationExperienceResponse } from "@/domain/educationExperience/Responses/EducationExperienceResponse";
import { createEducationExperienceUseCase } from "@/domain/educationExperience/useCases/createEducationExperienceUseCase";
import { updateEducationExperienceUseCase } from "@/domain/educationExperience/useCases/updateEducationExperienceUseCase";
import { deleteEducationExperienceUseCase } from "@/domain/educationExperience/useCases/deleteEducationExperienceUseCase";
import Modal from "../Modal";
import { EducationForm } from "./EducationForm";
import EditButton from "../EditButton";

export default function EditEducationModal({
    doctorId,
    initialEducations,
    onClose,
}: {
    doctorId: number;
    initialEducations: EducationExperienceResponse[];
    onClose: () => void;
}) {
    const [educations, setEducations] = useState(initialEducations);
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);

    // Modal states
    const [showCreate, setShowCreate] = useState(false);
    const [editIndex, setEditIndex] = useState<number | null>(null);

    // Crear nueva educación
    const handleCreate = async (values: Partial<EducationExperienceResponse>) => {
        setLoading(true);
        setApiError(null);
        try {
            const res = await createEducationExperienceUseCase({
                degree: values.degree!,
                institution: values.institution!,
                startDate: values.startDate!,
                endDate: values.endDate || null,
                doctorId,
            });
            setEducations([...educations, res.data]);
            setShowCreate(false);
            setLoading(false);
        } catch (e: any) {
            setApiError(e?.response?.data?.message || "Error al crear educación");
            setLoading(false);
        }
    };

    // Editar educación existente
    const handleEdit = async (values: Partial<EducationExperienceResponse>) => {
        if (editIndex === null) return;
        setLoading(true);
        setApiError(null);
        try {
            const edu = educations[editIndex];
            const res = await updateEducationExperienceUseCase({
                id: edu.id,
                degree: values.degree!,
                institution: values.institution!,
                startDate: values.startDate!,
                endDate: values.endDate || null,
                doctorId,
            });
            const newList = [...educations];
            newList[editIndex] = res.data;
            setEducations(newList);
            setEditIndex(null);
            setLoading(false);
        } catch (e: any) {
            setApiError(e?.response?.data?.message || "Error al actualizar educación");
            setLoading(false);
        }
    };

    // Eliminar educación
    const handleDelete = async () => {
        if (editIndex === null) return;
        setLoading(true);
        setApiError(null);
        try {
            const edu = educations[editIndex];
            await deleteEducationExperienceUseCase(edu.id);
            setEducations(educations.filter((_, idx) => idx !== editIndex));
            setEditIndex(null);
            setLoading(false);
        } catch (e: any) {
            setApiError(e?.response?.data?.message || "Error al eliminar educación");
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="mb-4 flex justify-end">
                <button
                    className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700"
                    onClick={() => setShowCreate(true)}
                >
                    Agregar nuevo
                </button>
            </div>
            {apiError && (
                <div className="text-red-600 text-sm mb-2">{apiError}</div>
            )}
            <div className="space-y-4">
                {educations.map((edu, idx) => (
                    <div key={edu.id} className="border rounded p-4 bg-gray-50 flex justify-between items-center relative">
                        <div>
                            <div className="font-semibold">{edu.degree}</div>
                            <div className={edu.isApproved ? "text-green-600 text-sm font-medium" : "text-yellow-500 text-sm font-medium"}>
                                {edu.isApproved ? "Aprobado" : "Aprobación pendiente"}
                            </div>
                            <div className="text-gray-600">{edu.institution}</div>
                            <div className="text-gray-500 text-sm">
                                {edu.startDate?.substring(0, 10)}{edu.endDate ? ` - ${edu.endDate.substring(0, 10)}` : ""}
                            </div>
                        </div>
                        <EditButton onClick={() => setEditIndex(idx)} />
                    </div>
                ))}
            </div>

            {/* Modal para crear */}
            <Modal open={showCreate} onClose={() => setShowCreate(false)} title="Agregar educación">
                <EducationForm
                    initialValues={{}}
                    onSubmit={handleCreate}
                    onCancel={() => setShowCreate(false)}
                    loading={loading}
                    submitLabel="Crear"
                />
            </Modal>

            {/* Modal para editar */}
            <Modal
                open={editIndex !== null}
                onClose={() => setEditIndex(null)}
                title="Editar educación"
            >
                {editIndex !== null && (
                    <EducationForm
                        initialValues={educations[editIndex]}
                        onSubmit={handleEdit}
                        onCancel={() => setEditIndex(null)}
                        loading={loading}
                        showDelete
                        onDelete={handleDelete}
                    />
                )}
            </Modal>

            <div className="flex justify-end mt-6">
                <button
                    className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                    onClick={onClose}
                >
                    Cerrar
                </button>
            </div>
        </div>
    );
}