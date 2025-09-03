import { ApiResponse } from "../ApiResponse";
import { ForgotPasswordResource } from "./Resources/ForgotPasswordResource";
import { LoginUser } from "./Resources/LoginUser";
import { ResetPasswordResource } from "./Resources/ResetPasswordResource";
import { UserResponse } from "./Responses/UserResponse";

export interface AuthRepository {
	login(loginUser: LoginUser): Promise<{ user: UserResponse; token: string }>;
	getCurrentUser(token: string): Promise<UserResponse>;
	forgotPassword(data: ForgotPasswordResource): Promise<ApiResponse<boolean>>;
	resetPassword(data: ResetPasswordResource): Promise<ApiResponse<boolean>>;
}
