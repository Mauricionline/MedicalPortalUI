import { specialtyService } from "@/infrastructure/api/specialtyService";

export const getSpecialtiesUseCase = async () => {
	return await specialtyService.getAll();
};
