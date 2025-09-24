import { DoctorSpecializationResponse } from "../../DoctorSpecialization/Responses/DoctorSpecializationResponse";

export interface DoctorListResponse {
    id: number;
    fullName: string;
    address: string;
    profilePicture: string;
    slug: string;
    doctorSpecializations: DoctorSpecializationResponse[];
}