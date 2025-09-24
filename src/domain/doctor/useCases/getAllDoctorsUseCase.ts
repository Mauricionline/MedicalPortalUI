import { doctorService } from "@/infrastructure/api/doctorService";

export const getAllDoctorsUseCase = async () => {
    return await doctorService.getAllDoctors();
};
