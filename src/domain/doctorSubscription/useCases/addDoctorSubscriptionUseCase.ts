import { doctorSubscriptionService } from "@/infrastructure/api/doctorSubscriptionService";
import { CreateDoctorSubscriptionResource } from "../Resources/CreateDoctorSubscriptionResource";

export const addDoctorSubscriptionUseCase = async (
    data: CreateDoctorSubscriptionResource
) => {
    return await doctorSubscriptionService.create(data);
};