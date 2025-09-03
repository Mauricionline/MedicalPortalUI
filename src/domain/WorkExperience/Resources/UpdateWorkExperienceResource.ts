export interface UpdateWorkExperienceResource {
    id: number;
    position: string;
    company: string;
    startDate: string;
    endDate?: string | null;
}