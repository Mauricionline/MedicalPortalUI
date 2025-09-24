import { DoctorListResponse } from '@/domain/doctor/Responses/GetDoctorResponse';
import api from './axiosInstance';
import { ApiResponse } from '@/domain/ApiResponse';
import { PagedResult } from '@/domain/PagedResult';
import { FullDoctorResponse } from '@/domain/doctor/Responses/FullDoctorResponse';
import { UpdateDoctorProfileResource } from '@/domain/doctor/Resources/UpdateDoctorProfileResource';
import { UpdateDoctorAboutResource } from '@/domain/doctor/Resources/UpdateDoctorAboutResource';
import { EducationExperienceResponse } from '@/domain/educationExperience/Responses/EducationExperienceResponse';
import { CreateEducationExperienceResource } from '@/domain/educationExperience/Resources/CreateEducationExperienceResource';
import { UpdateEducationExperienceResource } from '@/domain/educationExperience/Resources/UpdateEducationExperienceResource';
import { WorkExperienceResponse } from '@/domain/WorkExperience/Responses/WorkExperienceResponse';
import { CreateWorkExperienceResource } from '@/domain/WorkExperience/Resources/CreateWorkExperienceResource';
import { UpdateWorkExperienceResource } from '@/domain/WorkExperience/Resources/UpdateWorkExperienceResource';
import { CreateDoctorSpecializationResource } from "@/domain/DoctorSpecialization/Resources/CreateDoctorSpecializationResource";
import { RemoveDoctorSpecializationResource } from "@/domain/DoctorSpecialization/Resources/RemoveDoctorSpecializationResource";
import { CreateDoctorServiceResource } from "@/domain/doctorService/Resources/CreateDoctorServiceResource";
import { RemoveDoctorServiceResource } from "@/domain/doctorService/Resources/RemoveDoctorServiceResource";
import { CreateDoctorLanguageResource } from "@/domain/doctorLanguage/Resources/CreateDoctorLanguageResource";
import { RemoveDoctorLanguageResource } from "@/domain/doctorLanguage/Resources/RemoveDoctorLanguageResource";
import { UpdateDoctorProfilePictureResource } from '@/domain/doctor/Resources/UpdateDoctorProfilePictureResource';
import { AdminDoctorResponse } from '@/domain/doctor/Responses/AdminDoctorResponse';

export const doctorService = {

    getDoctors: async (
        fullName?: string,
        specializationId?: number,
        gender?: string,
        page: number = 1,
        pageSize: number = 10
    ): Promise<ApiResponse<PagedResult<DoctorListResponse[]>>> => {
        const response = await api.get('/doctor', {
            params: {
                fullName,
                specializationId,
                gender,
                page,
                pageSize,
            },
        });
        return response.data;
    },

    getDoctorById: async (doctorId: string): Promise<any> => {
        const response = await api.get(`/doctor/${doctorId}`);
        return response.data;
    },

    getDoctorByUserId: async (userId: string): Promise<ApiResponse<DoctorListResponse>> => {
        const response = await api.get(`/doctor/user/${userId}`);
        return response.data;
    },

    getFullDoctorById: async (id: string): Promise<ApiResponse<FullDoctorResponse>> => {
        const response = await api.get(`/doctor/FullDoctor/${id}`);
        return response.data;
    },

    updateProfile: async (data: UpdateDoctorProfileResource): Promise<ApiResponse<FullDoctorResponse>> => {
        const response = await api.put('/doctor/updateDoctorProfile', data);
        return response.data;
    },

    updateAbout: async (data: UpdateDoctorAboutResource): Promise<ApiResponse<FullDoctorResponse>> => {
        const response = await api.patch('/doctor/updateAbout', data);
        return response.data;
    },

    createEducationExperience: async (
        data: CreateEducationExperienceResource
    ): Promise<ApiResponse<EducationExperienceResponse>> => {
        const response = await api.post('/doctor/education-experience', data);
        return response.data;
    },

    updateEducationExperience: async (
        data: UpdateEducationExperienceResource
    ): Promise<ApiResponse<EducationExperienceResponse>> => {
        const response = await api.put(`/doctor/education-experience`, data);
        return response.data;
    },

    deleteEducationExperience: async (
        id: number
    ): Promise<ApiResponse<null>> => {
        const response = await api.delete(`/doctor/education-experience/${id}`);
        return response.data;
    },

    // Métodos para WorkExperience
    createWorkExperience: async (
        data: CreateWorkExperienceResource
    ): Promise<ApiResponse<WorkExperienceResponse>> => {
        const response = await api.post('/doctor/work-experience', data);
        return response.data;
    },

    updateWorkExperience: async (
        data: UpdateWorkExperienceResource
    ): Promise<ApiResponse<WorkExperienceResponse>> => {
        const response = await api.put(`/doctor/work-experience`, data);
        return response.data;
    },

    deleteWorkExperience: async (
        id: number
    ): Promise<ApiResponse<null>> => {
        const response = await api.delete(`/doctor/work-experience/${id}`);
        return response.data;
    },

    // Specializations
    addDoctorSpecialization: async (
        data: CreateDoctorSpecializationResource
    ): Promise<ApiResponse<string>> => {
        const response = await api.post("/doctor/add-specialization", data);
        return response.data;
    },

    removeDoctorSpecialization: async (
        data: RemoveDoctorSpecializationResource
    ): Promise<ApiResponse<string>> => {
        const response = await api.delete("/doctor/remove-specialization", { data });
        return response.data;
    },

    // Services
    addDoctorService: async (
        data: CreateDoctorServiceResource
    ): Promise<ApiResponse<string>> => {
        const response = await api.post("/doctor/add-service", data);
        return response.data;
    },

    removeDoctorService: async (
        data: RemoveDoctorServiceResource
    ): Promise<ApiResponse<string>> => {
        const response = await api.delete("/doctor/remove-service", { data });
        return response.data;
    },

    // Languages
    addDoctorLanguage: async (
        data: CreateDoctorLanguageResource
    ): Promise<ApiResponse<string>> => {
        const response = await api.post("/doctor/add-language", data);
        return response.data;
    },

    removeDoctorLanguage: async (
        data: RemoveDoctorLanguageResource
    ): Promise<ApiResponse<string>> => {
        const response = await api.delete("/doctor/remove-language", { data });
        return response.data;
    },

    updateProfilePicture: async (
        data: UpdateDoctorProfilePictureResource
    ): Promise<ApiResponse<FullDoctorResponse>> => {
        const response = await api.patch('/doctor/updateProfilePicture', data);
        return response.data;
    },

    getAllDoctors: async (): Promise<ApiResponse<DoctorListResponse[]>> => {
        const response = await api.get('/doctor/admin/list-all-doctors');
        return response.data;
    },

    adminGetBySlug: async (slug: string): Promise<ApiResponse<AdminDoctorResponse>> => {
        const response = await api.get(`/doctor/admin/doctor/${slug}`);
        return response.data;
    },

    getDoctorsWithUnapprovedEducation: async (): Promise<ApiResponse<FullDoctorResponse[]>> => {
        const response = await api.get('/doctor/with-unapproved-education');
        return response.data;
    },

    getDoctorEducationExperiences: async (doctorId: number): Promise<ApiResponse<EducationExperienceResponse[]>> => {
        const response = await api.get(`/doctor/${doctorId}/education-experiences`);
        return response.data;
    },

    approveEducationExperience: async (educationId: number): Promise<ApiResponse<EducationExperienceResponse>> => {
        const response = await api.put(`/doctor/education-experience/${educationId}/approve`);
        return response.data;
    },
};
