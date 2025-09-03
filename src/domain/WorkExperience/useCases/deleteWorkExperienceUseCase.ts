import { doctorService } from "@/infrastructure/api/doctorService";

export const deleteWorkExperienceUseCase = async (
    id: number
) => {
    return await doctorService.deleteWorkExperience(id);
};
