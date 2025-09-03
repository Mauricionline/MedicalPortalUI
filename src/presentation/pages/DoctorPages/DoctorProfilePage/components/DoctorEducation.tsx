import { EducationExperienceResponse } from "@/domain/educationExperience/Responses/EducationExperienceResponse"
import { formatDateToMonthYear } from "@/shared/dateUtils"

type Props = {
    doctorEducations: EducationExperienceResponse[]
}

export default function DoctorEducation({ doctorEducations }: Props) {
    return (
        <>
            <h2 className="text-xl font-semibold mb-4">Educación</h2>
            <div className="space-y-4">
                {doctorEducations.filter((education) => education.isApproved).map((doctorEducation) => (
                    <div key={doctorEducation.id} className="flex">
                        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                            <span>🎓</span>
                        </div>
                        <div>
                            <h3 className="font-medium">{doctorEducation.degree}</h3>
                            <p className="text-gray-600">{doctorEducation.institution}</p>
                            <p className="text-gray-500 text-sm">
                                {formatDateToMonthYear(doctorEducation.startDate)}
                                {doctorEducation.endDate ? ' - ' + formatDateToMonthYear(doctorEducation.endDate) : '- Presente'}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}
