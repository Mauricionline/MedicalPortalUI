export interface CreateWorkExperienceResource {
    position: string;
    company: string;
    startDate: string;
    endDate?: string | null;
    doctorId: number;
}