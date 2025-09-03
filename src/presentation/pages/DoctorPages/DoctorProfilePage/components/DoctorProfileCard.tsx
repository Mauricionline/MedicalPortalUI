import { FullDoctorResponse } from "@/domain/doctor/Responses/FullDoctorResponse"
import { Mail, MapPin, Phone, User } from "lucide-react"

type Props = {
    doctor: FullDoctorResponse
}

export default function DoctorProfileCard({ doctor }: Props) {
    const genderColor = doctor.gender === "Femenino" ? "text-pink-500" : "text-blue-600";

    return (
        <>

            {/* Doctor info */}
            <div className="flex-grow">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                    <div>
                        <h1 className="text-2xl font-bold">{doctor.fullName}</h1>
                    </div>
                </div>

                <div className="mt-4 space-y-2 text-gray-600">
                    <div className="flex items-center">
                        <User size={18} className={`mr-2 ${genderColor}`} />
                        <span>{doctor.gender}</span>
                    </div>
                    <div className="flex items-center">
                        <MapPin size={18} className="mr-2 text-blue-600" />
                        <span>{doctor.address}</span>
                    </div>
                    <div className="flex items-center">
                        <Phone size={18} className="mr-2 text-blue-600" />
                        <span>{doctor.phoneNumber}</span>
                    </div>
                    <div className="flex items-center">
                        <Mail size={18} className="mr-2 text-blue-600" />
                        <span>{doctor.user.email}</span>
                    </div>
                </div>
            </div>
        </>
    )
}
