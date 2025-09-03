import { doctorService } from "@/infrastructure/api/doctorService";
import { CreateEducationExperienceResource } from "../Resources/CreateEducationExperienceResource";

export const createEducationExperienceUseCase = async (
    data: CreateEducationExperienceResource
) => {
    return await doctorService.createEducationExperience(data);
};
