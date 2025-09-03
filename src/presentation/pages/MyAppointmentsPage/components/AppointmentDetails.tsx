// components/AppointmentDetails.tsx
import { Appointment } from '../MyAppointmentsPage'; // ajusta el path si es necesario
import { Video, MapPin, Clock, CheckCircle, XCircle } from 'lucide-react';

type Props = {
    appointment: Appointment;
    activeTab: 'upcoming' | 'past';
};

export const AppointmentDetails = ({ appointment, activeTab }: Props) => {
    return (
        <div className="p-4 border-t">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Tipo de consulta</h4>
                    <p className="flex items-center">
                        {appointment.type === 'video' ? (
                            <>
                                <Video size={16} className="mr-2 text-blue-600" />
                                Videoconsulta
                            </>
                        ) : (
                            <>
                                <MapPin size={16} className="mr-2 text-blue-600" />
                                Consulta presencial
                            </>
                        )}
                    </p>
                </div>

                {appointment.address && (
                    <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-1">Dirección</h4>
                        <p className="flex items-center">
                            <MapPin size={16} className="mr-2 text-blue-600" />
                            {appointment.address}
                        </p>
                    </div>
                )}

                <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Estado</h4>
                    <p className="flex items-center">
                        {appointment.status === 'confirmada' || appointment.status === 'completada' ? (
                            <CheckCircle size={16} className="mr-2 text-green-600" />
                        ) : (
                            <Clock size={16} className="mr-2 text-yellow-600" />
                        )}
                        {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                    </p>
                </div>
            </div>

            {activeTab === 'upcoming' && (
                <div className="mt-4 flex flex-wrap gap-2">
                    {appointment.type === 'video' && appointment.status === 'confirmada' && (
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center">
                            <Video size={16} className="mr-2" />
                            Iniciar videoconsulta
                        </button>
                    )}
                    <button className="border border-blue-600 text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50">Reprogramar</button>
                    <button className="border border-red-600 text-red-600 px-4 py-2 rounded-md hover:bg-red-50 flex items-center">
                        <XCircle size={16} className="mr-2" />
                        Cancelar cita
                    </button>
                </div>
            )}

            {activeTab === 'past' && (
                <div className="mt-4 flex flex-wrap gap-2">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Ver detalles médicos</button>
                    <button className="border border-blue-600 text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50">Agendar seguimiento</button>
                </div>
            )}
        </div>
    );
};
