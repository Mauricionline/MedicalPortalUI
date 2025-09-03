import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DoctorListResponse } from "@/domain/doctor/Responses/GetDoctorResponse";
import { EducationExperienceResponse } from "@/domain/educationExperience/Responses/EducationExperienceResponse";
import Modal from "@/presentation/pages/DoctorPages/DoctorProfilePage/components/Modal";
import { getDoctorsWithUnapprovedEducationUseCase } from "@/domain/doctor/useCases/getDoctorsWithUnapprovedEducationUseCase";
import { getDoctorEducationExperiencesUseCase } from "@/domain/doctor/useCases/getDoctorEducationExperiencesUseCase";
import { approveEducationExperienceUseCase } from "@/domain/doctor/useCases/approveEducationExperienceUseCase";

export default function AdminEducationExperiencesPage() {
    const [doctors, setDoctors] = useState<DoctorListResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Modal state
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState<DoctorListResponse | null>(null);
    const [educations, setEducations] = useState<EducationExperienceResponse[]>([]);
    const [eduLoading, setEduLoading] = useState(false);
    const [eduError, setEduError] = useState<string | null>(null);

    useEffect(() => {
        const fetchDoctors = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await getDoctorsWithUnapprovedEducationUseCase();
                setDoctors(res.data);
            } catch (e: any) {
                setError("Error al cargar los doctores.");
            }
            setLoading(false);
        };
        fetchDoctors();
    }, []);

    // Cargar experiencias educativas del doctor seleccionado
    const openEducationModal = async (doctor: DoctorListResponse) => {
        setSelectedDoctor(doctor);
        setModalOpen(true);
        setEduLoading(true);
        setEduError(null);
        try {
            const res = await getDoctorEducationExperiencesUseCase(doctor.id);
            setEducations(res.data.filter(e => !e.isApproved));
        } catch {
            setEduError("Error al cargar experiencias educativas.");
        }
        setEduLoading(false);
    };

    const approveEducation = async (educationId: number) => {
        try {
            await approveEducationExperienceUseCase(educationId);
            const newEducations = educations.filter(e => e.id !== educationId);
            setEducations(newEducations);

            if (newEducations.length === 0 && selectedDoctor) {
                setModalOpen(false);
                setDoctors(doctors.filter(d => d.id !== selectedDoctor.id));
            }
        } catch {
            alert("No se pudo aprobar la experiencia.");
        }
    };

    const handleCloseModal = () => {
        setModalOpen(false);
        if (selectedDoctor && educations.length === 0) {
            setDoctors(doctors.filter(d => d.id !== selectedDoctor.id));
        }
    };

    return (
        <div className="max-w-3xl mx-auto py-10">
            <h2 className="text-2xl font-bold mb-6 text-blue-700">Doctores con experiencias educativas no aprobadas</h2>
            {loading && <div>Cargando...</div>}
            {error && <div className="text-red-500">{error}</div>}
            {!loading && !error && (
                <div className="bg-white rounded shadow p-4">
                    {doctors.length === 0 ? (
                        <div className="text-gray-500">No hay doctores pendientes de aprobación educativa.</div>
                    ) : (
                        <ul className="divide-y">
                            {doctors.map((doctor) => (
                                <li key={doctor.id} className="py-4 flex items-center justify-between gap-2">
                                    <div>
                                        <div className="font-semibold">{doctor.fullName}</div>
                                    </div>
                                    <div className="flex gap-2">
                                        <Link
                                            to={`/doctor/${doctor.fullName.split(' ').join('-')}/${doctor.id}`}
                                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                                        >
                                            Ver perfil
                                        </Link>
                                        <button
                                            className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700"
                                            onClick={() => openEducationModal(doctor)}
                                        >
                                            Ver experiencias
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            )}

            <Modal open={modalOpen} onClose={handleCloseModal} title={`Experiencias educativas de ${selectedDoctor?.fullName}`}>
                {eduLoading && <div>Cargando...</div>}
                {eduError && <div className="text-red-500">{eduError}</div>}
                {!eduLoading && !eduError && (
                    <div>
                        {educations.length === 0 ? (
                            <div className="text-gray-500">No hay experiencias pendientes de aprobación.</div>
                        ) : (
                            <ul className="divide-y">
                                {educations.map(edu => (
                                    <li key={edu.id} className="py-3 flex justify-between items-center">
                                        <div>
                                            <div className="font-semibold">{edu.degree}</div>
                                            <div className="text-gray-600">{edu.institution}</div>
                                            <div className="text-gray-500 text-sm">
                                                {edu.startDate?.substring(0, 10)}{edu.endDate ? ` - ${edu.endDate.substring(0, 10)}` : ""}
                                            </div>
                                        </div>
                                        <button
                                            className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                                            onClick={() => approveEducation(edu.id)}
                                        >
                                            Aprobar
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}