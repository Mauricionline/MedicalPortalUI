import { CreateDoctorSpecializationResource } from "@/domain/DoctorSpecialization/Resources/CreateDoctorSpecializationResource";
import { doctorService } from "@/infrastructure/api/doctorService";

export const addDoctorSpecializationUseCase = async (
    data: CreateDoctorSpecializationResource
) => {
    return await doctorService.addDoctorSpecialization(data);
};