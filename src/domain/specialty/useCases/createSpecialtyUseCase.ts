import { specialtyService } from "@/infrastructure/api/specialtyService";
import { CreateSpecializationResource } from "../Resources/CreateSpecializationResource";

export const createSpecialtyUseCase = async (specialization: CreateSpecializationResource) => {
  return await specialtyService.create(specialization);
};
