export interface UpdateEducationExperienceResource {
    id: number;
    degree: string;
    institution: string;
    startDate: string;
    endDate?: string | null;
    doctorId: number;
}