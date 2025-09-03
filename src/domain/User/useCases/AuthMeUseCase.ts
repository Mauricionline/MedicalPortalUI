import { userService } from "@/infrastructure/api/userService";

export const AuthMeUseCase = async (
    token: string
) => {
    return await userService.getCurrentUser(token);
};
