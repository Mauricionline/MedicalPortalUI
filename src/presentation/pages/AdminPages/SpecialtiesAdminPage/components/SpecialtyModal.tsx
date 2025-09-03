import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const specialtySchema = z.object({
    name: z.string().min(2, "El nombre es requerido"),
});

type Props = {
    onClose: () => void;
    onSubmit: (name: string) => void;
    initialName?: string;
};

export function SpecialtyModal({ onClose, onSubmit, initialName }: Props) {
    const { register, handleSubmit, formState: { errors } } = useForm<{ name: string }>({
        resolver: zodResolver(specialtySchema),
        defaultValues: { name: initialName || "" }
    });

    return (
        <div className="fixed inset-0 bg-white/40 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-sm border-2 border-black">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                    {initialName ? "Editar" : "Crear"} especialidad
                </h3>
                <form
                    onSubmit={handleSubmit(data => onSubmit(data.name))}
                    className="space-y-4"
                >
                    <div>
                        <input
                            {...register("name")}
                            className="border border-gray-300 px-4 py-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Nombre de la especialidad"
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                        )}
                    </div>
                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700"
                        >
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}