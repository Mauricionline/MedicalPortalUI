import { doctorService } from "@/infrastructure/api/doctorService";

export const getDoctorEducationExperiencesUseCase = async (doctorId: number) => {
    return await doctorService.getDoctorEducationExperiences(doctorId);
};