import { useEffect, useState } from "react";
import { DoctorServiceResponse } from "@/domain/doctorService/Responses/DoctorServiceResponse";
import { ServiceResponse } from "@/domain/service/Responses/ServiceResponse";
import { getAllServicesUseCase } from "@/domain/service/useCases/getAllServicesUseCase";
import { X } from "lucide-react";
import { addDoctorServiceUseCase } from "@/domain/doctor/useCases/addDoctorServiceUseCase";
import { removeDoctorServiceUseCase } from "@/domain/doctor/useCases/removeDoctorServiceUseCase";

export default function EditServicesModal({
    doctorId,
    initialServices,
}: {
    doctorId: number;
    initialServices: DoctorServiceResponse[];
}) {
    const [services, setServices] = useState<DoctorServiceResponse[]>(initialServices);
    const [allServices, setAllServices] = useState<ServiceResponse[]>([]);
    const [selectedServiceId, setSelectedServiceId] = useState<string>("");
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);

    useEffect(() => {
        fetchServices();
    }, []);

    // Cargar todos los servicios disponibles
    const fetchServices = async () => {
        try {
            const res = await getAllServicesUseCase();
            setAllServices(res.data);
        } catch {
            setAllServices([]);
        }
    };

    // Agregar servicio al doctor
    const handleAddService = async () => {
        if (!selectedServiceId) return;
        setLoading(true);
        setApiError(null);
        try {
            await addDoctorServiceUseCase({
                doctorId,
                serviceId: Number(selectedServiceId),
            });
            // Busca el servicio seleccionado en allServices
            const addedService = allServices.find(s => s.id === Number(selectedServiceId));
            if (addedService) {
                await fetchServices();
                setServices([...services, { id: addedService.id, service: addedService! }]);
            }
            setSelectedServiceId("");
            setLoading(false);
        } catch (e: any) {
            setApiError(e?.response?.data?.message || "Error al agregar servicio");
            setLoading(false);
        }
    };

    // Eliminar servicio del doctor
    const handleDelete = async (serviceId: number) => {
        setLoading(true);
        setApiError(null);
        try {
            await removeDoctorServiceUseCase({
                doctorId,
                serviceId,
            });
            setServices(services.filter(s => s.service.id !== serviceId));
            setLoading(false);
        } catch (e: any) {
            setApiError(e?.response?.data?.message || "Error al eliminar servicio");
            setLoading(false);
        }
    };

    // Servicios que el doctor aún NO tiene
    const availableServices = allServices.filter(
        s => !services.some(ds => ds.service.id === s.id)
    );

    return (
        <div>
            <div className="mb-4">
                <label className="block font-medium mb-1">Agregar servicio</label>
                <div className="flex gap-2">
                    <select
                        className="w-full border rounded px-3 py-2"
                        value={selectedServiceId}
                        onChange={e => setSelectedServiceId(e.target.value)}
                        disabled={loading}
                    >
                        <option value="">Selecciona un servicio</option>
                        {availableServices.map(service => (
                            <option key={service.id} value={service.id}>
                                {service.name}
                            </option>
                        ))}
                    </select>
                    <button
                        className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                        onClick={handleAddService}
                        disabled={loading || !selectedServiceId}
                        type="button"
                    >
                        Agregar
                    </button>
                </div>
            </div>
            {apiError && (
                <div className="text-red-600 text-sm mb-2">{apiError}</div>
            )}
            <div className="space-y-4">
                {services.map((srv) => (
                    <div key={srv.id} className="border rounded p-4 bg-gray-50 flex justify-between items-center relative">
                        <div>
                            <div className="font-semibold">{srv.service.name}</div>
                        </div>
                        <button
                            className="text-red-500 hover:text-red-700"
                            onClick={() => handleDelete(srv.service.id)}
                            disabled={loading}
                            title="Eliminar"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}