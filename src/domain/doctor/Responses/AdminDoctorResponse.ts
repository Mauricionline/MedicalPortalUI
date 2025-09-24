import { DoctorSubscriptionResponse } from "@/domain/doctorSubscription/Responses/DoctorSubscriptionResponse";

export interface AdminDoctorResponse {
    id: number;
    fullName: string;
    profilePicture: string;
    gender: string;
    slug: string;
    
    doctorSubscriptions: DoctorSubscriptionResponse[];
}