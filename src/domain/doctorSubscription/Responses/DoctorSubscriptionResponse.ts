import { DoctorSubscriptionStatusResponse } from "@/domain/doctorSubscriptionStatus/Responses/DoctorSubscriptionStatusResponse";
import { SubscriptionTypeResponse } from "@/domain/subscription/Responses/SubscriptionTypeResponse";

export interface DoctorSubscriptionResponse {
    id: number;
    startDate: string;
    endDate: string;
    
    subscriptionType: SubscriptionTypeResponse;
    doctorSubscriptionStatus: DoctorSubscriptionStatusResponse;
}