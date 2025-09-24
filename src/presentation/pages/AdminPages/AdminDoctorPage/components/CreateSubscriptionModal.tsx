import { FC, useState } from "react";
import { X } from "lucide-react";
import { SubscriptionTypeResponse } from "@/domain/subscriptionType/Responses/SubscriptionTypeResponse";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: {
        startDate: string;
        subscriptionTypeId: number;
    }) => void;
    subscriptionTypes: SubscriptionTypeResponse[];
}

export const CreateSubscriptionModal: FC<Props> = ({
    isOpen,
    onClose,
    onSubmit,
    subscriptionTypes,
}) => {
    const [startDate, setStartDate] = useState("");
    const [subscriptionTypeId, setSubscriptionTypeId] = useState<number>(0);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        console.log(startDate, subscriptionTypeId);
        if (!startDate || !subscriptionTypeId) {
            alert("Por favor completa todos los campos");
            return;
        }

        onSubmit({
            startDate,
            subscriptionTypeId,
        });

        // limpiar
        setStartDate("");
        setSubscriptionTypeId(0);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-card rounded-xl shadow-lg w-full max-w-lg p-6">
                {/* Header */}
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold text-text-primary">
                        Nueva Suscripción
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-text-secondary hover:text-text-primary"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* StartDate */}
                    <div>
                        <label className="block text-sm font-medium text-text-primary">
                            Fecha de inicio
                        </label>
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="w-full mt-1 px-3 py-2 border border-text-secondary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
                        />
                    </div>

                    {/* SubscriptionType */}
                    <div>
                        <label className="block text-sm font-medium text-text-primary">
                            Tipo de suscripción
                        </label>
                        <select
                            value={subscriptionTypeId}
                            onChange={(e) => setSubscriptionTypeId(Number(e.target.value))}
                            className="w-full mt-1 px-3 py-2 border border-text-secondary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
                        >
                            <option value={0}>Selecciona un tipo</option>
                            {subscriptionTypes.map((type) => (
                                <option key={type.id} value={type.id}>
                                    {type.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-3 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-lg border border-text-secondary/30 text-text-secondary hover:bg-text-secondary/10 transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary-dark transition-colors"
                        >
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
