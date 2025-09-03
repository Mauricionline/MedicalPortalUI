import { RemoveDoctorLanguageResource } from "@/domain/doctorLanguage/Resources/RemoveDoctorLanguageResource";
import { doctorService } from "@/infrastructure/api/doctorService";

export const removeDoctorLanguageUseCase = async (
    data: RemoveDoctorLanguageResource
) => {
    return await doctorService.removeDoctorLanguage(data);
};
