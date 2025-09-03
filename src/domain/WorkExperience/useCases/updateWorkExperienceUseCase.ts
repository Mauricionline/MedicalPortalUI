import { doctorService } from "@/infrastructure/api/doctorService";
import { UpdateWorkExperienceResource } from "../Resources/UpdateWorkExperienceResource";

export const updateWorkExperienceUseCase = async (
    data: UpdateWorkExperienceResource
) => {
    return await doctorService.updateWorkExperience(data);
};
