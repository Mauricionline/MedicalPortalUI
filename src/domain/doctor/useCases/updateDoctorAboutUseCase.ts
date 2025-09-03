import { doctorService } from "@/infrastructure/api/doctorService";
import { UpdateDoctorAboutResource } from "../Resources/UpdateDoctorAboutResource";

export const updateDoctorAboutUseCase = async (
    data: UpdateDoctorAboutResource
) => {
    return await doctorService.updateAbout(data);
};
