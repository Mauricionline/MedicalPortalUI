import { ApiResponse } from "@/domain/ApiResponse";
import api from "./axiosInstance";
import { ServiceResponse } from "@/domain/service/Responses/ServiceResponse";
import { UpdateServiceResource } from "@/domain/service/Resources/UpdateServiceResource";
import { CreateServiceResource } from "@/domain/service/Resources/CreateServiceResource";

export const serviceService = {
    async create(newSpecialization: CreateServiceResource) {
        const response = await api.post('/service', newSpecialization);
        return response.data as ApiResponse<ServiceResponse>;
    },
    async update(specialization: UpdateServiceResource) {
        const response = await api.put('/service', specialization);
        return response.data as ApiResponse<ServiceResponse>;
    },
    async getAll() {
        const response = await api.get('/service');
        return response.data as ApiResponse<ServiceResponse[]>;
    }
};
