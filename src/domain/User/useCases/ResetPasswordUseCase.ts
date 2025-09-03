import { AuthRepository } from '@/domain/User/userRepository';
import { ResetPasswordResource } from '../Resources/ResetPasswordResource';

export const ResetPasswordUseCase = async (
    email: string,
    token: string,
    newPassword: string,
    authRepository: AuthRepository
) => {
    const data: ResetPasswordResource = { email, token, newPassword };
    return await authRepository.resetPassword(data);
};
