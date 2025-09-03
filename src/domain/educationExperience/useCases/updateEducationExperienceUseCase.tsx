import { doctorService } from "@/infrastructure/api/doctorService";
import { UpdateEducationExperienceResource } from "../Resources/UpdateEducationExperienceResource";

export const updateEducationExperienceUseCase = async (
    data: UpdateEducationExperienceResource
) => {
    return await doctorService.updateEducationExperience(data);
};
