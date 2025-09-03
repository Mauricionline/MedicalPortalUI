import { useState } from "react";
import { WorkExperienceResponse } from "@/domain/WorkExperience/Responses/WorkExperienceResponse";
import Modal from "../../Modal";
import { WorkExperienceForm } from "./WorkExperienceForm";
import EditButton from "../../EditButton";
import { updateWorkExperienceUseCase } from "@/domain/WorkExperience/useCases/updateWorkExperienceUseCase";
import { deleteWorkExperienceUseCase } from "@/domain/WorkExperience/useCases/deleteWorkExperienceUseCase";
import { createWorkExperienceUseCase } from "@/domain/WorkExperience/useCases/createWorkExperienceUseCase";

export default function EditWorkExperienceModal({
    doctorId,
    initialExperiences,
    onClose,
}: {
    doctorId: number;
    initialExperiences: WorkExperienceResponse[];
    onClose: () => void;
}) {
    const [experiences, setExperiences] = useState(initialExperiences);
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);

    // Modal states
    const [showCreate, setShowCreate] = useState(false);
    const [editIndex, setEditIndex] = useState<number | null>(null);

    // Crear nueva experiencia
    const handleCreate = async (values: Partial<WorkExperienceResponse>) => {
        setLoading(true);
        setApiError(null);
        try {
            const res = await createWorkExperienceUseCase({
                position: values.position!,
                company: values.company!,
                startDate: values.startDate!,
                endDate: values.endDate || null,
                doctorId,
            });
            setExperiences([...experiences, res.data]);
            setShowCreate(false);
            setLoading(false);
        } catch (e: any) {
            setApiError(e?.response?.data?.message || "Error al crear experiencia");
            setLoading(false);
        }
    };

    // Editar experiencia existente
    const handleEdit = async (values: Partial<WorkExperienceResponse>) => {
        if (editIndex === null) return;
        setLoading(true);
        setApiError(null);
        try {
            const exp = experiences[editIndex];
            const res = await updateWorkExperienceUseCase({
                id: exp.id,
                position: values.position!,
                company: values.company!,
                startDate: values.startDate!,
                endDate: values.endDate || null,
            });
            const newList = [...experiences];
            newList[editIndex] = res.data;
            setExperiences(newList);
            setEditIndex(null);
            setLoading(false);
        } catch (e: any) {
            setApiError(e?.response?.data?.message || "Error al actualizar experiencia");
            setLoading(false);
        }
    };

    // Eliminar experiencia
    const handleDelete = async () => {
        if (editIndex === null) return;
        setLoading(true);
        setApiError(null);
        try {
            const exp = experiences[editIndex];
            await deleteWorkExperienceUseCase(exp.id);
            setExperiences(experiences.filter((_, idx) => idx !== editIndex));
            setEditIndex(null);
            setLoading(false);
        } catch (e: any) {
            setApiError(e?.response?.data?.message || "Error al eliminar experiencia");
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
                {experiences.map((exp, idx) => (
                    <div key={exp.id} className="border rounded p-4 bg-gray-50 flex justify-between items-center relative">
                        <div>
                            <div className="font-semibold">{exp.position}</div>
                            <div className="text-gray-600">{exp.company} - {exp.location}</div>
                            <div className="text-gray-500 text-sm">
                                {exp.startDate?.substring(0, 10)}{exp.endDate ? ` - ${exp.endDate.substring(0, 10)}` : ""}
                            </div>
                        </div>
                        <EditButton onClick={() => setEditIndex(idx)} />
                    </div>
                ))}
            </div>

            {/* Modal para crear */}
            <Modal open={showCreate} onClose={() => setShowCreate(false)} title="Agregar experiencia">
                <WorkExperienceForm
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
                title="Editar experiencia"
            >
                {editIndex !== null && (
                    <WorkExperienceForm
                        initialValues={experiences[editIndex]}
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