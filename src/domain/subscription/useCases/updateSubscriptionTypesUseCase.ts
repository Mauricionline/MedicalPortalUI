import { subscriptionService } from "@/infrastructure/api/subscriptionService";
import { UpdateSubscriptionTypeResource } from "../Resources/UpdateSubscriptionTypeResource";

export const updateSubscriptionTypesUseCase = async (subscriptionType: UpdateSubscriptionTypeResource) => {
	return await subscriptionService.updateSubscriptionType(subscriptionType);
};
