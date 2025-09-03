import { CreateSpecializationResource } from "@/domain/specialty/Resources/CreateSpecializationResource";
import { UpdateSpecializationResource } from "@/domain/specialty/Resources/UpdateSpecializationResource";
import { SpecializationResponse } from "@/domain/specialty/Responses/SpecializationResponse";
import { SpecialtyRepository } from "@/domain/specialty/specialtyRepository";
import api from './axiosInstance';
import { GetSpecializationWithMedicsResponse } from "@/domain/specialty/Responses/GetSpecializationWithMedicsResponse";
import { ApiResponse } from "@/domain/ApiResponse";

export const specialtyService: SpecialtyRepository = {
    async getWithMedics() {
        const response = await api.get('/Specialization/GetWithMedics');
        return response.data.data as GetSpecializationWithMedicsResponse[];
    },
    async create(newSpecialization: CreateSpecializationResource) {
        const response = await api.post('/Specialization', newSpecialization);
        return response.data.data as SpecializationResponse;
    },
    async update(specialization: UpdateSpecializationResource) {
        const response = await api.put('/Specialization', specialization);
        return response.data.data as SpecializationResponse;
    },
    async getAll() {
        const response = await api.get('/Specialization');
        return response.data as ApiResponse<SpecializationResponse[]>;
    }
};
