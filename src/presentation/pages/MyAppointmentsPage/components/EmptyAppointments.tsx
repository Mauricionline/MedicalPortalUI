import { Calendar } from 'lucide-react';

type Props = {
    activeTab: 'upcoming' | 'past';
};

const EmptyAppointments = ({ activeTab }: Props) => (
    <div className="text-center py-8">
        <div className="w-16 h-16 mx-auto bg-gray-200 rounded-full flex items-center justify-center mb-4">
            <Calendar size={32} className="text-gray-500" />
        </div>
        <h3 className="text-lg font-medium mb-2">
            No hay citas {activeTab === 'upcoming' ? 'programadas' : 'pasadas'}
        </h3>
        {activeTab === 'upcoming' && (
            <>
                <p className="text-gray-600 mb-4">Agenda una cita con un médico para empezar a cuidar tu salud.</p>
                <a
                    href="/doctors"
                    className="inline-block bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
                >
                    Ver médicos disponibles
                </a>
            </>
        )}
    </div>
);

export default EmptyAppointments;
