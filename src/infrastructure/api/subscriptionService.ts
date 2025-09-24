import { ApiResponse } from '@/domain/ApiResponse';
import { CreateSubscriptionTypeResource } from '@/domain/subscription/Resources/CreateSubscriptionTypeResource';
import { UpdateSubscriptionTypeResource } from '@/domain/subscription/Resources/UpdateSubscriptionTypeResource';
import { SubscriptionTypeResponse } from '@/domain/subscriptionType/Responses/SubscriptionTypeResponse';

import axios from '@/infrastructure/api/axiosInstance';


export const subscriptionService = {
    async getAllSubscriptionTypes() {
        const response = await axios.get('subscription/types');
        return response.data as ApiResponse<SubscriptionTypeResponse[]>;
    },

    async getActiveSubscriptionTypes() {
        const response = await axios.get('subscription/types/active');
        return response.data as ApiResponse<SubscriptionTypeResponse[]>;
    },

    async createSubscriptionType(subscriptionType: CreateSubscriptionTypeResource) {
        const response = await axios.post('subscription/type', subscriptionType);
        return response.data as ApiResponse<SubscriptionTypeResponse>;
    },

    async updateSubscriptionType(subscriptionType: UpdateSubscriptionTypeResource) {
        const response = await axios.put('subscription/type', subscriptionType);
        return response.data as ApiResponse<SubscriptionTypeResponse>;
    },

    async GetDoctorSubscriptionStatus() {
        const response = await axios.get('subscription/doctor-subscription-status');
        return response.data as ApiResponse<SubscriptionTypeResponse[]>;
    }
};
