import { doctorService } from "@/infrastructure/api/doctorService";

export const getDoctorByUserIdUseCase = async (
    userId: string
) => {
    return await doctorService.getDoctorByUserId(userId);
};
