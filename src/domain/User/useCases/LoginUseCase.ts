import { AuthRepository } from '@/domain/User/userRepository';
import { LoginUser } from '../Resources/LoginUser';

export const loginUseCase = async (
  loginUser: LoginUser,
  authRepository: AuthRepository
) => {
  return await authRepository.login(loginUser);
};
