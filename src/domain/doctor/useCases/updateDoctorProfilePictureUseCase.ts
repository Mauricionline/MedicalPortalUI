import { doctorService } from "@/infrastructure/api/doctorService";
import { UpdateDoctorProfilePictureResource } from "../Resources/UpdateDoctorProfilePictureResource";

export const updateDoctorProfilePictureUseCase = async (
    doctorId: number, profilePicture: string) => {
    const doctor: UpdateDoctorProfilePictureResource = {
        id: doctorId,
        profilePicture,
    };
    return await doctorService.updateProfilePicture(doctor);
};


