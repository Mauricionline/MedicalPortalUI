
import { subscriptionService } from "@/infrastructure/api/subscriptionService";

export const getActiveSubscriptionTypesUseCase = async () => {
    return await subscriptionService.getActiveSubscriptionTypes();
};
