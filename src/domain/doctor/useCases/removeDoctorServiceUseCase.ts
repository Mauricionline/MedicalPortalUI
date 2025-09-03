import { RemoveDoctorServiceResource } from "@/domain/doctorService/Resources/RemoveDoctorServiceResource";
import { doctorService } from "@/infrastructure/api/doctorService";

export const removeDoctorServiceUseCase = async (
    data: RemoveDoctorServiceResource
) => {
    return await doctorService.removeDoctorService(data);
};
