import { ApiResponse } from "@/domain/ApiResponse";
import api from "./axiosInstance";
import { CreateDoctorSubscriptionResource } from "@/domain/doctorSubscription/Resources/CreateDoctorSubscriptionResource";
import { DoctorSubscriptionResponse } from "@/domain/doctorSubscription/Responses/DoctorSubscriptionResponse";
import { UpdateDoctorSubscriptionStatusResource } from "@/domain/doctorSubscription/Resources/UpdateDoctorSubscriptionStatusResource";

export const doctorSubscriptionService = {
    async create(newSubscription: CreateDoctorSubscriptionResource) {
        const response = await api.post('/subscription/doctor-subscription', newSubscription);
        return response.data as ApiResponse<DoctorSubscriptionResponse>;
    },

    async updateDoctorSubscriptionStatus(data: UpdateDoctorSubscriptionStatusResource) {
        const response = await api.put('/subscription/update-doctor-subscription-status', data);
        return response.data as ApiResponse<DoctorSubscriptionResponse>;
    }
}