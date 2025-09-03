import { ApiResponse } from "../ApiResponse";
import { CreateSpecializationResource } from "./Resources/CreateSpecializationResource";
import { UpdateSpecializationResource } from "./Resources/UpdateSpecializationResource";
import { GetSpecializationWithMedicsResponse } from "./Responses/GetSpecializationWithMedicsResponse";
import { SpecializationResponse } from "./Responses/SpecializationResponse";

export interface SpecialtyRepository {
    getWithMedics(): Promise<GetSpecializationWithMedicsResponse[]>;
    getAll(): Promise<ApiResponse<SpecializationResponse[]>>;
    create(newSpecialization: CreateSpecializationResource): Promise<SpecializationResponse>;
    update(specialization: UpdateSpecializationResource): Promise<SpecializationResponse>;
}
