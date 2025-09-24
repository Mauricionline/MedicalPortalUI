import { doctorService } from "@/infrastructure/api/doctorService";

export const adminGetBySlugUseCase = async (slug: string) => {
    return await doctorService.adminGetBySlug(slug);
};
