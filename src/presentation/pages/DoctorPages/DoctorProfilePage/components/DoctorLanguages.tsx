import { DoctorLanguageResponse } from "@/domain/doctorLanguage/Responses/DoctorLanguageResponse"

type Props = {
    doctorLanguages: DoctorLanguageResponse[]
}

export const DoctorLanguages = ({ doctorLanguages }: Props) => {
    return (
        <>
            <h2 className="text-xl font-semibold mb-4">Idiomas</h2>
            <div className="flex space-x-2">
                {doctorLanguages.map((doctorLanguage) => (
                    <span key={doctorLanguage.languageId} className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
                        {doctorLanguage.language.name} ({doctorLanguage.proficiency})
                    </span>
                ))}
            </div>
        </>
    )
}
