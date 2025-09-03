export interface CreateEducationExperienceResource {
    degree: string;
    institution: string;
    startDate: string;
    endDate?: string | null;
    doctorId: number;
}