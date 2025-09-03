import { DoctorServiceResponse } from "@/domain/doctorService/Responses/DoctorServiceResponse"

type Props = {
    doctorServices: DoctorServiceResponse[]
}

export const DoctorServices = ({ doctorServices }: Props) => {
    return (
        <>
            <h2 className="text-xl font-semibold mb-4">Servicios</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {doctorServices.map((service) => (
                    <li key={service.service.id} className="flex items-center">
                        <span className="mr-2 text-blue-600">✓</span>
                        <span>{service?.service?.name}</span>
                    </li>
                ))}
            </ul>
        </>
    )
}
