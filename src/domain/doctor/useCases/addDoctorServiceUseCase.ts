import { CreateDoctorServiceResource } from "@/domain/doctorService/Resources/CreateDoctorServiceResource";
import { doctorService } from "@/infrastructure/api/doctorService";

export const addDoctorServiceUseCase = async (
    data: CreateDoctorServiceResource
) => {
    return await doctorService.addDoctorService(data);
};
