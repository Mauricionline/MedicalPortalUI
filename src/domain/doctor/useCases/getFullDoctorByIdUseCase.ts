import { doctorService } from "@/infrastructure/api/doctorService";

export const getFullDoctorByIdUseCase = async (
    id: string
) => {
    return await doctorService.getFullDoctorById(id);
};
