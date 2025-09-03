export interface CreateSubscriptionTypeResource {
    name: string;
    price: number;
    durationInDays: number;
    description: string;
    status: string;
    numberOfAppointments: number;
}