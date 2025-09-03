import { useState } from "react";
import { EducationExperienceResponse } from "@/domain/educationExperience/Responses/EducationExperienceResponse";

export function EducationForm({
    initialValues,
    onSubmit,
    onCancel,
    loading,
    submitLabel = "Guardar",
    showDelete,
    onDelete
}: {
    initialValues: Partial<EducationExperienceResponse>;
    onSubmit: (values: Partial<EducationExperienceResponse>) => void;
    onCancel: () => void;
    loading: boolean;
    submitLabel?: string;
    showDelete?: boolean;
    onDelete?: () => void;
}) {
    const [form, setForm] = useState({
        degree: initialValues.degree || "",
        institution: initialValues.institution || "",
        startDate: initialValues.startDate ? initialValues.startDate.substring(0, 10) : "",
        endDate: initialValues.endDate ? initialValues.endDate.substring(0, 10) : "",
    });

    return (
        <form
            onSubmit={e => {
                e.preventDefault();
                onSubmit(form);
            }}
            className="space-y-4"
        >
            <div>
                <label className="block font-medium mb-1">Título</label>
                <input
                    className="w-full border rounded px-3 py-2"
                    value={form.degree}
                    onChange={e => setForm(f => ({ ...f, degree: e.target.value }))}
                    required
                />
            </div>
            <div>
                <label className="block font-medium mb-1">Institución</label>
                <input
                    className="w-full border rounded px-3 py-2"
                    value={form.institution}
                    onChange={e => setForm(f => ({ ...f, institution: e.target.value }))}
                    required
                />
            </div>
            <div>
                <label className="block font-medium mb-1">Fecha inicio</label>
                <input
                    type="date"
                    className="w-full border rounded px-3 py-2"
                    value={form.startDate}
                    onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))}
                    required
                />
            </div>
            <div>
                <label className="block font-medium mb-1">Fecha fin</label>
                <input
                    type="date"
                    className="w-full border rounded px-3 py-2"
                    value={form.endDate}
                    onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))}
                />
            </div>
            <div className="flex justify-between items-center">
                <div>
                    {showDelete && onDelete && (
                        <button
                            type="button"
                            className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600 mr-2"
                            onClick={onDelete}
                            disabled={loading}
                        >
                            Eliminar
                        </button>
                    )}
                </div>
                <div className="flex gap-2">
                    <button
                        type="button"
                        className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Cancelar
                    </button>
                    <button
                        type="submit"
                        className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                        disabled={loading}
                    >
                        {submitLabel}
                    </button>
                </div>
            </div>
        </form>
    );
}