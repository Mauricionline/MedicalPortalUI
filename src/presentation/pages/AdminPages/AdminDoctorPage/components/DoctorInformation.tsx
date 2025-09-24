import { FC, useEffect, useState } from "react";
import { AdminDoctorResponse } from "@/domain/doctor/Responses/AdminDoctorResponse";
import { PlusCircle, Calendar, Tag, RefreshCw } from "lucide-react";
import { DoctorSubscriptionResponse } from "@/domain/doctorSubscription/Responses/DoctorSubscriptionResponse";
import { CreateSubscriptionModal } from "./CreateSubscriptionModal";
import { getActiveSubscriptionTypesUseCase } from "@/domain/subscriptionType/useCases/getActiveSubscriptionTypesUseCase";
import { SubscriptionTypeResponse } from "@/domain/subscriptionType/Responses/SubscriptionTypeResponse";
import { addDoctorSubscriptionUseCase } from "@/domain/doctorSubscription/useCases/addDoctorSubscriptionUseCase";
import { ChangeSubscriptionStatusModal } from "./ChangeSubscriptionStatusModal";
import { DoctorSubscriptionStatusResponse } from "@/domain/doctorSubscriptionStatus/Responses/DoctorSubscriptionStatusResponse";
import { getDoctorSubscriptionStatusUseCase } from "@/domain/doctorSubscriptionStatus/useCases/getDoctorSubscriptionStatusUseCase";
import { updateDoctorSubscriptionStatusUseCase } from "@/domain/doctorSubscription/useCases/updateDoctorSubscriptionStatusUseCase";

type Props = {
    doctor: AdminDoctorResponse;
    fetchDoctor: () => void;
};

export const DoctorInformation: FC<Props> = ({ doctor, fetchDoctor }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [subscriptionTypes, setSubscriptionTypes] = useState<SubscriptionTypeResponse[]>([]);
    const [isChangeStatusModalOpen, setIsChangeStatusModalOpen] = useState(false);
    const [selectedSubscriptionId, setSelectedSubscriptionId] = useState<number | null>(null);
    const [statuses, setStatuses] = useState<DoctorSubscriptionStatusResponse[]>([]);


    useEffect(() => {
        getActiveSubscriptionTypes();
        getDoctorSubscriptionStatus();
    }, []);

    const getDoctorSubscriptionStatus = async () => {
        const res = await getDoctorSubscriptionStatusUseCase();
        if (res.success) {
            setStatuses(res.data);
        }
    }

    const getActiveSubscriptionTypes = async () => {
        const res = await getActiveSubscriptionTypesUseCase();
        if (res.success) {
            setSubscriptionTypes(res.data);
        }
    }

    const handleCreateSubscription = () => {
        setIsModalOpen(true);
    };

    const handleSubmitSubscription = async (data: {
        startDate: string;
        subscriptionTypeId: number;
    }) => {
        const payload = {
            ...data,
            doctorId: doctor.id,
        };

        try {
            const res = await addDoctorSubscriptionUseCase(payload);
            if (res.success) {
                fetchDoctor();
                setIsModalOpen(false);
            }
        } catch (error) {
            console.error("Error al agregar la suscripción:", error);
        }

    };

    return (
        <>
            <div className="space-y-6">
                <div className="bg-card rounded-xl shadow-sm border border-text-secondary/20 p-6">
                    <div className="flex items-center gap-4">
                        {doctor.profilePicture ? (
                            <img
                                src={doctor.profilePicture}
                                alt={doctor.fullName}
                                className="h-20 w-20 rounded-full object-cover ring-2 ring-primary/30"
                            />
                        ) : (
                            <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-2xl font-bold">
                                {doctor.fullName
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")
                                    .substring(0, 2)}
                            </div>
                        )}

                        <div>
                            <h2 className="text-2xl font-semibold text-text-primary">{doctor.fullName}</h2>
                            <p className="text-sm text-text-secondary">ID: {doctor.id}</p>
                            <p className="text-sm text-text-secondary">Slug: {doctor.slug}</p>
                            <p className="text-sm text-text-secondary">Género: {doctor.gender}</p>
                        </div>
                    </div>
                </div>

                {/* Suscripciones */}
                <div className="bg-card rounded-xl shadow-sm border border-text-secondary/20">
                    <div className="flex justify-between items-center px-6 py-4 border-b border-text-secondary/20">
                        <h3 className="text-lg font-semibold text-text-primary">Suscripciones</h3>
                        <button
                            onClick={handleCreateSubscription}
                            className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg transition-colors"
                        >
                            <PlusCircle size={18} />
                            Nueva Suscripción
                        </button>
                    </div>

                    <div className="divide-y divide-text-secondary/20">
                        {doctor.doctorSubscriptions.length > 0 ? (
                            doctor.doctorSubscriptions.map((sub: DoctorSubscriptionResponse) => (
                                <div key={sub.id} className="px-6 py-4 flex justify-between items-center">
                                    {/* Info de la suscripción */}
                                    <div>
                                        <p className="text-text-primary font-medium flex items-center gap-2">
                                            <Tag size={16} className="text-primary" />
                                            {sub.subscriptionType.name}
                                        </p>
                                        <p className="text-sm text-text-secondary flex items-center gap-2">
                                            <Calendar size={14} />
                                            {new Date(sub.startDate).toLocaleDateString()} -{" "}
                                            {new Date(sub.endDate).toLocaleDateString()}
                                        </p>
                                        <p className="text-sm text-text-secondary">
                                            Estado:{" "}
                                            <span className="font-medium text-primary">
                                                {sub.doctorSubscriptionStatus.name}
                                            </span>
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => {
                                            setSelectedSubscriptionId(sub.id);
                                            setIsChangeStatusModalOpen(true);
                                        }}
                                        className="
                                        flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium 
                                        text-primary border border-primary/30 bg-white 
                                        hover:bg-primary hover:text-white hover:border-primary-dark 
                                        transition-colors cursor-pointer"
                                    >
                                        <RefreshCw size={16} />
                                        Cambiar Estado
                                    </button>
                                </div>
                            ))
                        ) : (
                            <div className="px-6 py-12 text-center text-text-secondary">
                                No hay suscripciones registradas
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <CreateSubscriptionModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleSubmitSubscription}
                subscriptionTypes={subscriptionTypes}
            />
            <ChangeSubscriptionStatusModal
                isOpen={isChangeStatusModalOpen}
                onClose={() => setIsChangeStatusModalOpen(false)}
                onSubmit={async (data) => {
                    await updateDoctorSubscriptionStatusUseCase(data);
                    setIsChangeStatusModalOpen(false);
                    fetchDoctor();
                }}
                subscriptionId={selectedSubscriptionId}
                statuses={statuses}
                currentStatusId={doctor.doctorSubscriptions.find((sub) => sub.id === selectedSubscriptionId)?.doctorSubscriptionStatus.id || null}
            />
        </>
    );
};
