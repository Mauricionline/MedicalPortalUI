import { DoctorLanguageResponse } from "@/domain/doctorLanguage/Responses/DoctorLanguageResponse";
import { DoctorServiceResponse } from "@/domain/doctorService/Responses/DoctorServiceResponse";
import { DoctorSpecializationResponse } from "@/domain/DoctorSpecialization/Responses/DoctorSpecializationResponse";
import { EducationExperienceResponse } from "@/domain/educationExperience/Responses/EducationExperienceResponse";
import { UserEmailResponse } from "@/domain/User/Responses/UserEmailResponse";
import { WorkExperienceResponse } from "@/domain/WorkExperience/Responses/WorkExperienceResponse";

export interface FullDoctorResponse {
    id: number;
    fullName: string;
    address: string;
    profilePicture: string;
    gender: string;
    phoneNumber: string;
    user: UserEmailResponse;
    about: string;
    doctorSpecializations: DoctorSpecializationResponse[];
    doctorServices: DoctorServiceResponse[];
    doctorLanguages: DoctorLanguageResponse[];
    educationExperiences: EducationExperienceResponse[];
    workExperiences: WorkExperienceResponse[];
}