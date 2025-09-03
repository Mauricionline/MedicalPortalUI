import { ApiResponse } from "@/domain/ApiResponse";
import api from "./axiosInstance";
import { LanguageResponse } from "@/domain/language/Responses/LanguageResponse";
import { CreateLanguageResource } from "@/domain/language/Resources/CreateLanguageResource";
import { UpdateLanguageResource } from "@/domain/language/Resources/UpdateLanguageResource";

export const languageService = {
    async create(newLanguage: CreateLanguageResource) {
        const response = await api.post('/language', newLanguage);
        return response.data as ApiResponse<LanguageResponse>;
    },
    async update(language: UpdateLanguageResource) {
        const response = await api.put('/language', language);
        return response.data as ApiResponse<LanguageResponse>;
    },
    async getAll() {
        const response = await api.get('/language');
        return response.data as ApiResponse<LanguageResponse[]>;
    }
}