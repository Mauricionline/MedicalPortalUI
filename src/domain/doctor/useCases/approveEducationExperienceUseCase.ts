import { doctorService } from "@/infrastructure/api/doctorService";

export const approveEducationExperienceUseCase = async (educationId: number) => {
    return await doctorService.approveEducationExperience(educationId);
};