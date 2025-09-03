import { subscriptionService } from "@/infrastructure/api/subscriptionService";

export const getSubscriptionTypesUseCase = async () => {
	return await subscriptionService.getAllSubscriptionTypes();
};
