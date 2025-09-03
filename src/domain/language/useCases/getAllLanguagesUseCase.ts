import { languageService } from "@/infrastructure/api/languageService";

export const getAllLanguagesUseCase = async () => {
    return await languageService.getAll();
};