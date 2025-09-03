import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// 1. Esquema de validación
const createDoctorSchema = z.object({
    fullName: z.string().min(1, "El nombre completo es obligatorio"),
    user: z.object({
        email: z.string().email("Correo electrónico inválido"),
    }),
});

type CreateDoctorFormValues = z.infer<typeof createDoctorSchema>;

export default function CreateDoctorForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CreateDoctorFormValues>({
        resolver: zodResolver(createDoctorSchema),
    });

    const onSubmit = (data: CreateDoctorFormValues) => {
        console.log("Datos enviados:", data);
        // Aquí podrías llamar a tu API con fetch o axios
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md space-y-4"
        >
            <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
                    Nombre completo
                </label>
                <input
                    id="fullName"
                    {...register("fullName")}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-600 focus:border-blue-600"
                />
                {errors.fullName && (
                    <p className="mt-1 text-sm text-red-600">{errors.fullName.message}</p>
                )}
            </div>

            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Correo electrónico
                </label>
                <input
                    id="email"
                    type="email"
                    {...register("user.email")}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-blue-600 focus:border-blue-600"
                />
                {errors.user?.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.user.email.message}</p>
                )}
            </div>

            <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
            >
                Crear doctor
            </button>
        </form>
    );
}
