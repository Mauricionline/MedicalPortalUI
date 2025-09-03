import { useState } from 'react';
import AppointmentsTabs from './components/AppointmentsTabs';
import AppointmentCard from './components/AppointmentCard';
import EmptyAppointments from './components/EmptyAppointments';

export type Appointment = {
	id: number;
	doctor: string;
	specialty: string;
	date: string;
	time: string;
	address?: string;
	type: 'presencial' | 'video';
	status: 'confirmada' | 'pendiente' | 'completada';
};

type AppointmentsByTab = {
	upcoming: Appointment[];
	past: Appointment[];
};

const MyAppointmentsPage = () => {
	const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
	const [expandedAppointment, setExpandedAppointment] = useState<number>(0);

	const toggleAppointmentDetails = (id: number) => {
		setExpandedAppointment(expandedAppointment === id ? 0 : id);
	};

	const appointments: AppointmentsByTab = {
		upcoming: [
			{
				id: 1,
				doctor: 'Dra. Ana García',
				specialty: 'Cardiología',
				date: '24 de abril, 2025',
				time: '10:30',
				address: 'Centro Médico Aurora, Calle Principal 123',
				type: 'presencial',
				status: 'confirmada',
			},
			{
				id: 2,
				doctor: 'Dr. Carlos Rodríguez',
				specialty: 'Pediatría',
				date: '30 de abril, 2025',
				time: '16:00',
				type: 'video',
				status: 'pendiente',
			},
		],
		past: [
			{
				id: 3,
				doctor: 'Dra. Laura Martínez',
				specialty: 'Dermatología',
				date: '15 de marzo, 2025',
				time: '11:00',
				address: 'Clínica Dermatológica, Plaza Mayor 789',
				type: 'presencial',
				status: 'completada',
			},
			{
				id: 4,
				doctor: 'Dr. Miguel Sánchez',
				specialty: 'Neurología',
				date: '2 de febrero, 2025',
				time: '17:30',
				type: 'video',
				status: 'completada',
			},
		],
	};

	return (
		<div>
			<h1 className="text-2xl md:text-3xl font-bold mb-6">Mis Citas</h1>
			<AppointmentsTabs activeTab={activeTab} onTabChange={setActiveTab} />
			<div className="p-6">
				{appointments[activeTab].length > 0 ? (
					<div className="space-y-4">
						{appointments[activeTab].map((appt) => (
							<div key={appt.id}>
								<AppointmentCard
									appointment={appt}
									isExpanded={expandedAppointment === appt.id}
									toggle={() => toggleAppointmentDetails(appt.id)}
									activeTab={activeTab}
								/>
							</div>
						))}
					</div>
				) : (
					<EmptyAppointments activeTab={activeTab} />
				)}
			</div>
		</div>
	);
};

export default MyAppointmentsPage;
