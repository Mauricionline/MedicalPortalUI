import { doctorService } from "@/infrastructure/api/doctorService";

export const getDoctorsWithUnapprovedEducationUseCase = async () => {
    return await doctorService.getDoctorsWithUnapprovedEducation();
};