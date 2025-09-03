import { CreateDoctorLanguageResource } from "@/domain/doctorLanguage/Resources/CreateDoctorLanguageResource";
import { doctorService } from "@/infrastructure/api/doctorService";

export const addDoctorLanguageUseCase = async (
    data: CreateDoctorLanguageResource
) => {
    return await doctorService.addDoctorLanguage(data);
};