import { FC, useState, useEffect } from "react";
import { X } from "lucide-react";
import { UpdateDoctorSubscriptionStatusResource } from "@/domain/doctorSubscription/Resources/UpdateDoctorSubscriptionStatusResource";
import { DoctorSubscriptionStatusResponse } from "@/domain/doctorSubscriptionStatus/Responses/DoctorSubscriptionStatusResponse";

type Props = {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: UpdateDoctorSubscriptionStatusResource) => void;
    subscriptionId: number | null;
    statuses: DoctorSubscriptionStatusResponse[];
    currentStatusId: number | null;
};

export const ChangeSubscriptionStatusModal: FC<Props> = ({
    isOpen,
    onClose,
    onSubmit,
    subscriptionId,
    statuses,
    currentStatusId,
}) => {
    const [statusId, setStatusId] = useState<number | null>(null);

    useEffect(() => {
        if (isOpen && currentStatusId !== null) {
            setStatusId(currentStatusId);
        }
    }, [isOpen, currentStatusId]);

    if (!isOpen || subscriptionId === null) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (statusId === null) return;
        onSubmit({ id: subscriptionId, doctorSubscriptionStatusId: Number(statusId) });
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-card rounded-2xl shadow-lg w-full max-w-md p-6 border border-text-secondary/20">
                {/* Header */}
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold text-text-primary">Cambiar Estado</h2>
                    <button onClick={onClose} className="text-text-secondary hover:text-error">
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-text-primary mb-1">
                            Selecciona el nuevo estado
                        </label>
                        <select
                            className="w-full border border-text-secondary/30 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                            value={statusId || ""}
                            onChange={(e) => setStatusId(Number(e.target.value))}
                        >
                            <option value="">-- Selecciona un estado --</option>
                            {statuses.map((s) => (
                                <option key={s.id} value={s.id}>
                                    {s.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-lg border border-text-secondary/30 text-text-secondary hover:bg-background"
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
