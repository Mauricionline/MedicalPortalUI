import { DoctorListResponse } from '@/domain/doctor/Responses/GetDoctorResponse';
import { MapPin } from 'lucide-react';
import { NavLink } from 'react-router-dom';

interface DoctorCardProps {
    doctor: DoctorListResponse;
}

export const DoctorCard = ({ doctor }: DoctorCardProps) => {
    const { id, fullName, address, profilePicture, doctorSpecializations } = doctor;

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <img
                src={profilePicture}
                alt={`Foto de perfil de ${fullName}`}
                className="w-full h-48 object-cover"
            />
            <div className="p-4 space-y-3">
                <h3 className="text-lg font-semibold text-gray-900">{fullName}</h3>

                {doctorSpecializations?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {doctorSpecializations.map((spec, index) => (
                            <span
                                key={index}
                                className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-1 rounded-full"
                            >
                                {spec.specialization.name}
                            </span>
                        ))}
                    </div>
                )}

                <div className="flex items-center text-sm text-gray-600">
                    <MapPin size={16} className="mr-1" />
                    <span>{address}</span>
                </div>

                <NavLink
                    to={`/doctor/${fullName.split(' ').join('-')}/${id}`}
                    className="block bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors text-center"
                >
                    Ver Perfil
                </NavLink>
            </div>
        </div>
    );
};
