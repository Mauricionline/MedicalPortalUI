import { LanguageResponse } from "@/domain/language/Responses/LanguageResponse";

export interface DoctorLanguageResponse {
    languageId: number;
    language: LanguageResponse;
    proficiency: string;
}