export interface EducationExperienceResponse {
    id: number;
    degree: string;
    institution: string;
    startDate: string;
    endDate?: string;
    isApproved: boolean;
}