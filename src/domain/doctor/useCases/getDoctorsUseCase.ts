import { doctorService } from "@/infrastructure/api/doctorService";

export const getDoctorsUseCase = async (
    fullName?: string,
    specializationId?: number,
    gender?: string,
    page: number = 1,
    pageSize: number = 10
) => {
    return await doctorService.getDoctors(fullName, specializationId, gender, page, pageSize);
};
