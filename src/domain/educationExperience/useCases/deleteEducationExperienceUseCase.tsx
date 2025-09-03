import { doctorService } from "@/infrastructure/api/doctorService";

export const deleteEducationExperienceUseCase = async (
    id: number
) => {
    return await doctorService.deleteEducationExperience(id);
};
