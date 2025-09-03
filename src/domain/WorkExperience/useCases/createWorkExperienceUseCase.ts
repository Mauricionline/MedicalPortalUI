import { doctorService } from "@/infrastructure/api/doctorService";
import { CreateWorkExperienceResource } from "../Resources/CreateWorkExperienceResource";

export const createWorkExperienceUseCase = async (
    data: CreateWorkExperienceResource
) => {
    return await doctorService.createWorkExperience(data);
};
