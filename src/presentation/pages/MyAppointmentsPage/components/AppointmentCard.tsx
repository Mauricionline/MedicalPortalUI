import { Calendar, Clock, Video, ChevronDown, ChevronUp } from 'lucide-react';
import { Appointment } from '../MyAppointmentsPage';
import { AppointmentDetails } from './AppointmentDetails';

type Props = {
    appointment: Appointment;
    isExpanded: boolean;
    toggle: () => void;
    activeTab: 'upcoming' | 'past';
};

const AppointmentCard = ({ appointment, isExpanded, toggle, activeTab }: Props) => (
    <div className="border rounded-lg overflow-hidden">
        <div
            className="bg-gray-50 p-4 flex flex-col md:flex-row md:items-center md:justify-between cursor-pointer"
            onClick={toggle}
        >
            <div className="flex items-start md:items-center mb-3 md:mb-0">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-4">
                    {appointment.type === 'video' ? <Video size={24} /> : <Calendar size={24} />}
                </div>
                <div>
                    <h3 className="font-semibold">{appointment.doctor}</h3>
                    <p className="text-blue-600">{appointment.specialty}</p>
                </div>
            </div>

            <div className="flex flex-wrap md:items-center justify-between md:justify-end md:space-x-6">
                <div className="flex items-center text-gray-600 mr-4 mb-2 md:mb-0">
                    <Calendar size={16} className="mr-1" />
                    <span>{appointment.date}</span>
                </div>
                <div className="flex items-center text-gray-600 mr-4 mb-2 md:mb-0">
                    <Clock size={16} className="mr-1" />
                    <span>{appointment.time}</span>
                </div>
                <div className="flex items-center">
                    <span className={`px-2 py-1 rounded-full text-xs ${appointment.status === 'confirmada'
                            ? 'bg-green-100 text-green-800'
                            : appointment.status === 'pendiente'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-blue-100 text-blue-800'
                        }`}>
                        {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                    </span>
                    {isExpanded ? <ChevronUp size={20} className="ml-2" /> : <ChevronDown size={20} className="ml-2" />}
                </div>
            </div>
        </div>

        {isExpanded && <AppointmentDetails appointment={appointment} activeTab={activeTab} />}
    </div>
);

export default AppointmentCard;
