import { DoctorSpecializationResponse } from "@/domain/DoctorSpecialization/Responses/DoctorSpecializationResponse"

type Props = {
    doctorSpecializations: DoctorSpecializationResponse[]
}

export const DoctorSpecialties = ({ doctorSpecializations }: Props) => {
    return (
        <>
            <h2 className="text-xl font-semibold mb-4">Especialidades</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {doctorSpecializations.map((specialization) => (
                    <li  key={specialization.specialization.id} className="flex items-center">
                        <span className="mr-2 text-blue-600">✓</span>
                        <span>{specialization?.specialization?.name}</span>
                    </li>
                ))}
            </ul>
        </>
    )
}
