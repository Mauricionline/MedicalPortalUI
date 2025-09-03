import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { SubscriptionTypeResponse } from "@/domain/subscription/Responses/SubscriptionTypeResponse";
import Modal from "../../DoctorPages/DoctorProfilePage/components/Modal";
import SubscriptionTypeTable from "./components/SubscriptionTypeTable";
import SubscriptionTypeForm from "./components/SubscriptionTypeForm";
import { getSubscriptionTypesUseCase } from "@/domain/subscription/useCases/getSubscriptionTypesUseCase";
import { CreateSubscriptionTypeResource } from "@/domain/subscription/Resources/CreateSubscriptionTypeResource";
import { UpdateSubscriptionTypeResource } from "@/domain/subscription/Resources/UpdateSubscriptionTypeResource";
import { updateSubscriptionTypesUseCase } from "@/domain/subscription/useCases/UpdateSubscriptionTypesUseCase";
import { createSubscriptionTypesUseCase } from "@/domain/subscription/useCases/CreateSubscriptionTypesUseCase";

export default function SubscriptionTypePage() {
    const [types, setTypes] = useState<SubscriptionTypeResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState<SubscriptionTypeResponse | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const response = await getSubscriptionTypesUseCase();
            setTypes(response.data);
            setLoading(false);
        };
        fetchData();
    }, []);

    const handleCreate = () => {
        setIsEditing(false);
        setSelected(null);
        setModalOpen(true);
    };

    const handleEdit = (type: SubscriptionTypeResponse) => {
        setIsEditing(true);
        setSelected(type);
        setModalOpen(true);
    };

    const handleSubmit = async (newType: CreateSubscriptionTypeResource | UpdateSubscriptionTypeResource) => {
        if (isEditing) {
            const response = await updateSubscriptionTypesUseCase(newType as UpdateSubscriptionTypeResource);

            setTypes((prev) => prev.map((t) => (t.id === selected?.id ? response.data : t)));
        } else {
            const response = await createSubscriptionTypesUseCase(newType as CreateSubscriptionTypeResource);

            setTypes((prev) => [...prev, response.data]);
        }
        setModalOpen(false);
    };

    if (loading) return <div className="text-center py-10 text-text-secondary">Cargando...</div>;

    return (
        <div className="p-6 bg-background min-h-screen">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-text-primary">Gestión de Planes de Suscripción</h1>
                <button
                    onClick={handleCreate}
                    className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark transition-colors"
                >
                    <Plus size={18} />
                </button>
            </div>

            <SubscriptionTypeTable
                types={types}
                onEdit={handleEdit}
            />

            <Modal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                title={isEditing ? "Editar Plan" : "Crear Nuevo Plan"}
            >
                <SubscriptionTypeForm
                    isEditing={isEditing}
                    selected={selected}
                    onCancel={() => setModalOpen(false)}
                    onSubmit={handleSubmit}
                />
            </Modal>
        </div>
    );
}
