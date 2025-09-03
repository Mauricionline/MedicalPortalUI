import { RoleResponse } from "@/domain/role/responses/roleResponse";

export interface UserResponse {
    id: string;
    email: string;
    role: RoleResponse
}
