import { specialtyService } from "@/infrastructure/api/specialtyService";

export const getSpecialtiesWithMedicsUseCase = async () => {
  return await specialtyService.getWithMedics();
};
