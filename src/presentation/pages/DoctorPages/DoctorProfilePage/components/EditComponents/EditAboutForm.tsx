import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateDoctorAboutUseCase } from "@/domain/doctor/useCases/updateDoctorAboutUseCase";

const aboutSchema = z.object({
    about: z.string().min(10, "La descripción debe tener al menos 10 caracteres"),
});

type AboutFormValues = z.infer<typeof aboutSchema>;

type EditAboutFormProps = {
    initialValues: AboutFormValues & { id: number; about: string };
    onCancel: () => void;
    onSuccess?: () => void;
};

export default function EditAboutForm({ initialValues, onCancel, onSuccess }: EditAboutFormProps) {
    const [apiError, setApiError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<AboutFormValues>({
        resolver: zodResolver(aboutSchema),
        defaultValues: { about: initialValues.about },
    });

    const onSubmit = async (data: AboutFormValues) => {
        setApiError(null);
        setLoading(true);
        try {
            await updateDoctorAboutUseCase({
                id: initialValues.id,
                about: data.about,
            });
            setLoading(false);
            if (onSuccess) onSuccess();
        } catch (error: any) {
            setLoading(false);
            setApiError(error?.response?.data?.message || "Ocurrió un error al guardar los cambios.");
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
                <label className="block font-medium mb-1">Sobre mí</label>
                <textarea
                    {...register("about")}
                    className="w-full border rounded px-3 py-2 min-h-[120px] resize-y"
                    placeholder="Describe tu experiencia, especialidad, etc."
                    disabled={loading}
                    maxLength={1000}
                />
                {errors.about && (
                    <span className="text-red-500 text-sm">{errors.about.message}</span>
                )}
            </div>
            {apiError && (
                <div className="text-red-600 text-sm">{apiError}</div>
            )}
            <div className="flex justify-end gap-2 items-center">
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
                    className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 flex items-center"
                    disabled={loading}
                >
                    {loading && (
                        <svg className="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                        </svg>
                    )}
                    Guardar
                </button>
            </div>
        </form>
    );
}