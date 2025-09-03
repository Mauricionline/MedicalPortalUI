import { RemoveDoctorSpecializationResource } from "@/domain/DoctorSpecialization/Resources/RemoveDoctorSpecializationResource";
import { doctorService } from "@/infrastructure/api/doctorService";

export const removeDoctorSpecializationUseCase = async (
    data: RemoveDoctorSpecializationResource
) => {
    return await doctorService.removeDoctorSpecialization(data);
};