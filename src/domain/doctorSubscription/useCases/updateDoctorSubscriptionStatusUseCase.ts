import { doctorSubscriptionService } from "@/infrastructure/api/doctorSubscriptionService";
import { UpdateDoctorSubscriptionStatusResource } from "../Resources/UpdateDoctorSubscriptionStatusResource";

export const updateDoctorSubscriptionStatusUseCase = async (
    data: UpdateDoctorSubscriptionStatusResource
) => {
    return await doctorSubscriptionService.updateDoctorSubscriptionStatus(data);
};