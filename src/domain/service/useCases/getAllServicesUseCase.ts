import { serviceService } from "@/infrastructure/api/serviceService";

export const getAllServicesUseCase = async () => {
    return await serviceService.getAll();
};
