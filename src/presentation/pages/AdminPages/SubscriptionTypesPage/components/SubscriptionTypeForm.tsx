import { CreateSubscriptionTypeResource } from "@/domain/subscription/Resources/CreateSubscriptionTypeResource";
import { UpdateSubscriptionTypeResource } from "@/domain/subscription/Resources/UpdateSubscriptionTypeResource";
import { z } from "zod";
import { useState } from "react";
import { SubscriptionTypeResponse } from "@/domain/subscription/Responses/SubscriptionTypeResponse";

interface Props {
    isEditing: boolean;
    selected: SubscriptionTypeResponse | null;
    onCancel: () => void;
    onSubmit: (data: CreateSubscriptionTypeResource | UpdateSubscriptionTypeResource) => void;
}

export default function SubscriptionTypeForm({ isEditing, selected, onCancel, onSubmit }: Props) {
    const [formError, setFormError] = useState<string | null>(null);

    const CreateSubscriptionTypeSchema = z.object({
        name: z.string().min(1, "El nombre es requerido"),
        price: z.number().min(0, "El precio debe ser mayor o igual a 0"),
        durationInDays: z.number().int().min(1, "La duración debe ser al menos 1 día"),
        description: z.string(),
        status: z.string().min(1),
        numberOfAppointments: z.number().int().min(0, "Debe ser 0 o mayor"),
    });

    const UpdateSubscriptionTypeSchema = CreateSubscriptionTypeSchema.extend({
        id: z.number().min(1, "El id es requerido"),
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormError(null);
        const formData = new FormData(e.currentTarget);

        let data: any = {
            name: formData.get("name") as string,
            price: Number(formData.get("price")),
            durationInDays: Number(formData.get("durationInDays")),
            description: (formData.get("description") as string) || "",
            status: formData.get("status") as string,
            numberOfAppointments: Number(formData.get("numberOfAppointments")),
        };

        if (isEditing && selected) {
            data = { ...data, id: selected.id };
        }

        try {
            if (isEditing) {
                const parsed: UpdateSubscriptionTypeResource = UpdateSubscriptionTypeSchema.parse(data);
                onSubmit(parsed);
            } else {
                const parsed: CreateSubscriptionTypeResource = CreateSubscriptionTypeSchema.parse(data);
                onSubmit(parsed);
            }
        } catch (err) {
            if (err instanceof z.ZodError) {
                setFormError(err.errors[0].message);
            } else {
                setFormError("Error en el formulario.");
            }
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {formError && (
                <div className="p-4 mb-4 text-sm text-red-700 bg-red-100 rounded" role="alert">
                    {formError}
                </div>
            )}
            <div>
                <label className="block text-sm font-medium text-text-secondary">Nombre</label>
                <input
                    name="name"
                    defaultValue={selected?.name}
                    required
                    className="w-full border rounded px-3 py-2 mt-1 focus:ring-2 focus:ring-primary focus:outline-none"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-text-secondary">Precio</label>
                <input
                    type="number"
                    step="0.01"
                    name="price"
                    defaultValue={selected?.price}
                    required
                    className="w-full border rounded px-3 py-2 mt-1 focus:ring-2 focus:ring-primary focus:outline-none"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-text-secondary">Duración (días)</label>
                <input
                    type="number"
                    name="durationInDays"
                    defaultValue={selected?.durationInDays}
                    required
                    className="w-full border rounded px-3 py-2 mt-1 focus:ring-2 focus:ring-primary focus:outline-none"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-text-secondary">Cantidad de citas</label>
                <input
                    type="number"
                    name="numberOfAppointments"
                    defaultValue={selected?.numberOfAppointments}
                    required
                    className="w-full border rounded px-3 py-2 mt-1 focus:ring-2 focus:ring-primary focus:outline-none"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-text-secondary">Descripción</label>
                <textarea
                    name="description"
                    defaultValue={selected?.description}
                    className="w-full border rounded px-3 py-2 mt-1 focus:ring-2 focus:ring-primary focus:outline-none"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-text-secondary">Estado</label>
                <select
                    name="status"
                    defaultValue={selected?.status || "Activo"}
                    className="w-full border rounded px-3 py-2 mt-1 focus:ring-2 focus:ring-primary focus:outline-none"
                >
                    <option value="Activo">Activo</option>
                    <option value="Inactivo">Inactivo</option>
                </select>
            </div>

            <div className="flex justify-end gap-2 pt-4">
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                >
                    Cancelar
                </button>
                <button
                    type="submit"
                    className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark"
                >
                    Guardar
                </button>
            </div>
        </form>
    );
}
