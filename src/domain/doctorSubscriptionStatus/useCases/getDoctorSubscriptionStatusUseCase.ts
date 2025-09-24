
import { subscriptionService } from "@/infrastructure/api/subscriptionService";

export const getDoctorSubscriptionStatusUseCase = async () => {
    return await subscriptionService.GetDoctorSubscriptionStatus();
};
