import { ServiceResponse } from "@/domain/service/Responses/ServiceResponse";

export interface DoctorServiceResponse {
    id: number;
    service: ServiceResponse;
}