import { doctorService } from "@/infrastructure/api/doctorService";
import { UpdateDoctorProfileResource } from "../Resources/UpdateDoctorProfileResource";

export const updateDoctorContactUseCase = async (
    id: string,
    data: UpdateDoctorProfileResource
) => {
    data.id = parseInt(id, 10);
    return await doctorService.updateProfile(data);
};
