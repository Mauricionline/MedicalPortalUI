import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateDoctorContactUseCase } from "@/domain/doctor/useCases/updateDoctorContactUseCase";

const contactSchema = z.object({
    address: z.string().min(5, "La dirección es obligatoria"),
    phoneNumber: z.string().min(7, "El teléfono es obligatorio"),
    gender: z.string().min(0, "El género es obligatorio"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

type EditContactFormProps = {
    initialValues: ContactFormValues & { id: number };
    onCancel: () => void;
    onSuccess?: () => void;
};

export default function EditContactForm({ initialValues, onCancel, onSuccess }: EditContactFormProps) {
    const [apiError, setApiError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
        defaultValues: initialValues,
    });

    const onSubmit = async (data: ContactFormValues) => {
        setApiError(null);
        setLoading(true);
        try {
            await updateDoctorContactUseCase(initialValues.id.toString(), {
                id: initialValues.id,
                address: data.address,
                phoneNumber: data.phoneNumber,
                gender: data.gender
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
                <label className="block font-medium mb-1">Dirección</label>
                <input
                    {...register("address")}
                    className="w-full border rounded px-3 py-2"
                    placeholder="Dirección"
                    disabled={loading}
                />
                {errors.address && (
                    <span className="text-red-500 text-sm">{errors.address.message}</span>
                )}
            </div>
            <div>
                <label className="block font-medium mb-1">Teléfono</label>
                <input
                    {...register("phoneNumber")}
                    className="w-full border rounded px-3 py-2"
                    placeholder="Teléfono"
                    disabled={loading}
                />
                {errors.phoneNumber && (
                    <span className="text-red-500 text-sm">{errors.phoneNumber.message}</span>
                )}
            </div>
            <div>
                <label className="block font-medium mb-1">Género</label>
                <select
                    {...register("gender")}
                    className="w-full border rounded px-3 py-2"
                    disabled={loading}
                >
                    <option value="">Selecciona género</option>
                    <option value="Masculino">Masculino</option>
                    <option value="Femenino">Femenino</option>
                </select>
                {errors.gender && (
                    <span className="text-red-500 text-sm">{errors.gender.message}</span>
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