import { AuthRepository } from '@/domain/User/userRepository';
import { ForgotPasswordResource } from '../Resources/ForgotPasswordResource';

export const ForgotPasswordUseCase = async (
    email: string,
    authRepository: AuthRepository
) => {
    const data: ForgotPasswordResource = { email };
    return await authRepository.forgotPassword(data);
};
