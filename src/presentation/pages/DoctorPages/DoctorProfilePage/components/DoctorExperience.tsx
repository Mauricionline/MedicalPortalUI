import { WorkExperienceResponse } from "@/domain/WorkExperience/Responses/WorkExperienceResponse"
import { formatDateToMonthYear } from "@/shared/dateUtils"

type Props = {
    doctorExperiences: WorkExperienceResponse[]
}

export default function DoctorExperience({ doctorExperiences }: Props) {
    return (
        <>
            <h2 className="text-xl font-semibold mb-4">Experiencia</h2>
            <div className="space-y-4">
                {doctorExperiences.map((experience) => (
                    <div key={experience.id} className="flex">
                        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                            <span>💼</span>
                        </div>
                        <div>
                            <h3 className="font-medium">{experience.position}</h3>
                            <p className="text-gray-600">{experience.company}</p>
                            <p className="text-gray-500 text-sm">
                                {formatDateToMonthYear(experience.startDate)}
                                {experience.endDate ? ' - ' + formatDateToMonthYear(experience.endDate) : ' - Presente'}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}
