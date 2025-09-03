import { ApiResponse } from '@/domain/ApiResponse';
import { ForgotPasswordResource } from '@/domain/User/Resources/ForgotPasswordResource';
import { LoginUser } from '@/domain/User/Resources/LoginUser';
import { ResetPasswordResource } from '@/domain/User/Resources/ResetPasswordResource';
import { UserResponse } from '@/domain/User/Responses/UserResponse';
import { AuthRepository } from '@/domain/User/userRepository';
import axios from '@/infrastructure/api/axiosInstance';


export const userService: AuthRepository = {
    async login(loginUser: LoginUser) {
        const response = await axios.post('/user/login', loginUser);
        return response.data.data as { user: UserResponse; token: string; };
    },

    async getCurrentUser(token: string) {
        const response = await axios.get('/user/auth/me', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data.data as UserResponse;
    },
    async forgotPassword(data : ForgotPasswordResource): Promise<ApiResponse<boolean>> {
        const response = await axios.post<ApiResponse<boolean>>('/user/forgot-password', data);
        return response.data as ApiResponse<boolean>;
    },
    async resetPassword(data: ResetPasswordResource): Promise<ApiResponse<boolean>> {
        const response = await axios.post<ApiResponse<boolean>>('/user/reset-password', data);
        return response.data as ApiResponse<boolean>;
    }
};
