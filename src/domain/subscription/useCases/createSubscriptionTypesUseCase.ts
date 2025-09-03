import { subscriptionService } from "@/infrastructure/api/subscriptionService";
import { CreateSubscriptionTypeResource } from "../Resources/CreateSubscriptionTypeResource";

export const createSubscriptionTypesUseCase = async (subscriptionType: CreateSubscriptionTypeResource) => {
	return await subscriptionService.createSubscriptionType(subscriptionType);
};
