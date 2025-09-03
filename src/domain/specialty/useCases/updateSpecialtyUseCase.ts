import { specialtyService } from "@/infrastructure/api/specialtyService";
import { UpdateSpecializationResource } from "../Resources/UpdateSpecializationResource";

export const updateSpecialtyUseCase = async (specialization: UpdateSpecializationResource) => {
  return await specialtyService.update(specialization);
};
