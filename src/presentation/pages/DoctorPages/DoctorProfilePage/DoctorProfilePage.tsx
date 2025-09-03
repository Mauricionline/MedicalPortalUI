import React, { useEffect, useState } from 'react';
import DoctorProfileCard from './components/DoctorProfileCard';
import DoctorEducation from './components/DoctorEducation';
import DoctorExperience from './components/DoctorExperience';
import DoctorAppointmentSection from './components/DoctorAppointmentSection';
import { DoctorAbout } from './components/DoctorAbout';
import { DoctorLanguages } from './components/DoctorLanguages';
import { DoctorServices } from './components/DoctorServices';
import { FullDoctorResponse } from '@/domain/doctor/Responses/FullDoctorResponse';
import { useParams } from 'react-router-dom';
import { getFullDoctorByIdUseCase } from '@/domain/doctor/useCases/getFullDoctorByIdUseCase';
import { useAuthStore } from '@/infrastructure/storage/authStore';
import EditButton from './components/EditButton';
import Modal from './components/Modal';
import EditContactForm from './components/EditComponents/EditContactForm';
import EditAboutForm from './components/EditComponents/EditAboutForm';
import EditEducationModal from './components/EditComponents/EditEducationModal';
import EditWorkExperienceModal from './components/EditComponents/WorkExperienceComponents/EditWorkExperienceModal';
import EditServicesModal from './components/EditComponents/ServiceComponents/EditServicesModal';
import EditLanguagesModal from './components/EditComponents/LanguagesComponents/EditLanguagesModal';
import { DoctorSpecialties } from './components/DoctorSpecialties';
import EditSpecialtiesModal from './components/EditComponents/SpecialtyComponents/EditSpecialtiesModal';
import ProfilePictureUploader from './components/EditComponents/ProfilePictureUploader';
import { updateDoctorProfilePictureUseCase } from '@/domain/doctor/useCases/updateDoctorProfilePictureUseCase';

const DoctorProfilePage: React.FC = () => {
    const { id } = useParams();
    const [doctor, setDoctor] = useState<FullDoctorResponse>();
    const [editDoctorOpen, setEditDoctorOpen] = useState(false);
    const [editAboutOpen, setEditAboutOpen] = useState(false);
    const [editEducationOpen, setEditEducationOpen] = useState(false);
    const [editExperienceOpen, setEditExperienceOpen] = useState(false);
    const [editServicesOpen, setEditServicesOpen] = useState(false);
    const [editSpecialtiesOpen, setEditSpecialtiesOpen] = useState(false);
    const [editLanguagesOpen, setEditLanguagesOpen] = useState(false);

    const user = useAuthStore(state => state.user);

    useEffect(() => {
        fetchDoctor();
    }, [id]);

    const fetchDoctor = async () => {
        if (id) {
            const response = await getFullDoctorByIdUseCase(id);
            if (response) {
                setDoctor(response.data);
            }
        }
    };

    const isOwner = user && doctor && user.id === doctor.user.id;

    const availableTimeSlots: Record<string, boolean> = {
        '9:00': true, '9:30': true, '10:00': true, '10:30': false,
        '11:00': true, '11:30': true, '12:00': false, '12:30': false,
        '16:00': true, '16:30': true, '17:00': true, '17:30': false,
        '18:00': true, '18:30': true
    };

    return (
        <div>
            <main className="container mx-auto px-4 py-8">
                {doctor && (
                    <>
                        <div className="flex flex-col lg:flex-row gap-8">
                            <div className="lg:w-2/3">
                                {/* Doctor profile card */}
                                <section className="mb-8 overflow-hidden p-3 relative">
                                    <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
                                        <div className="p-6">
                                            <div className="flex flex-col md:flex-row">
                                                {/* Doctor image */}
                                                <div className="md:w-48 h-48 md:h-auto bg-gray-200 rounded-lg flex-shrink-0 mb-4 md:mb-0 md:mr-6">
                                                    {isOwner ? (
                                                        <ProfilePictureUploader
                                                            imageUrl={doctor.profilePicture}
                                                            onUploadSuccess={async (newUrl) => {
                                                                await updateDoctorProfilePictureUseCase(doctor.id, newUrl);
                                                                fetchDoctor();
                                                            }}
                                                        />
                                                    ) : (
                                                        <img
                                                            src={doctor.profilePicture || "/default-profile.png"}
                                                            alt="Profile"
                                                            className="object-cover w-full h-full rounded-full"
                                                        />
                                                    )}
                                                </div>
                                                {isOwner && <EditButton onClick={() => setEditDoctorOpen(true)} />}
                                                <DoctorProfileCard doctor={doctor} />
                                            </div>
                                        </div>
                                    </div>
                                </section>
                                <div className="bg-white">
                                    <section className="mb-8 rounded-lg shadow-md overflow-hidden p-3 relative">
                                        {isOwner && <EditButton onClick={() => setEditSpecialtiesOpen(true)} />}
                                        <DoctorSpecialties doctorSpecializations={doctor.doctorSpecializations} />
                                    </section>
                                    {/* About section */}
                                    <section className="mb-8 rounded-lg shadow-md overflow-hidden p-3 relative">
                                        {isOwner && <EditButton onClick={() => setEditAboutOpen(true)} />}
                                        <DoctorAbout doctor={doctor} />
                                    </section>

                                    {/* Education section */}
                                    <section className="mb-8 rounded-lg shadow-md overflow-hidden p-3 relative">
                                        {isOwner && <EditButton onClick={() => setEditEducationOpen(true)} />}
                                        <DoctorEducation doctorEducations={doctor.educationExperiences} />
                                    </section>

                                    {/* Experience section */}
                                    <section className="mb-8 rounded-lg shadow-md overflow-hidden p-3 relative">
                                        {isOwner && <EditButton onClick={() => setEditExperienceOpen(true)} />}
                                        <DoctorExperience doctorExperiences={doctor.workExperiences} />
                                    </section>

                                    {/* Services section */}
                                    <section className="mb-8 rounded-lg shadow-md overflow-hidden p-3 relative">
                                        {isOwner && <EditButton onClick={() => setEditServicesOpen(true)} />}
                                        <DoctorServices doctorServices={doctor.doctorServices} />
                                    </section>

                                    {/* Languages section */}
                                    <section className='mb-8 rounded-lg shadow-md overflow-hidden p-3 relative'>
                                        {isOwner && <EditButton onClick={() => setEditLanguagesOpen(true)} />}
                                        <DoctorLanguages doctorLanguages={doctor.doctorLanguages} />
                                    </section>
                                </div>
                            </div>

                            {/* Appointment booking */}
                            <div className="lg:w-1/3">
                                <DoctorAppointmentSection availableTimeSlots={availableTimeSlots} onSelect={() => { }} />
                            </div>
                        </div>


                        {/* Modals para editar cada sección */}
                        <Modal open={editDoctorOpen} onClose={() => setEditDoctorOpen(false)} title="Editar dirección y teléfono">
                            {doctor && (
                                <EditContactForm
                                    initialValues={{
                                        id: doctor.id,
                                        address: doctor.address,
                                        phoneNumber: doctor.phoneNumber,
                                        gender: doctor.gender,
                                    }}
                                    onCancel={() => setEditDoctorOpen(false)}
                                    onSuccess={() => {
                                        setEditDoctorOpen(false);
                                        fetchDoctor();
                                    }}
                                />
                            )}
                        </Modal>
                        <Modal open={editAboutOpen} onClose={() => setEditAboutOpen(false)} title="Editar Sobre Mí">
                            {doctor && (
                                <EditAboutForm
                                    initialValues={{
                                        id: doctor.id,
                                        about: doctor.about,
                                    }}
                                    onCancel={() => setEditAboutOpen(false)}
                                    onSuccess={() => {
                                        setEditAboutOpen(false);
                                        fetchDoctor();
                                    }}
                                />
                            )}
                        </Modal>
                        <Modal open={editEducationOpen}
                            onClose={() => {
                                setEditEducationOpen(false);
                                fetchDoctor();
                            }} title="Editar Educación">
                            <EditEducationModal
                                doctorId={doctor.id}
                                initialEducations={doctor.educationExperiences}
                                onClose={() => {
                                    setEditEducationOpen(false);
                                    fetchDoctor();
                                }}
                            />
                        </Modal>
                        <Modal open={editExperienceOpen}
                            onClose={() => {
                                setEditExperienceOpen(false);
                                fetchDoctor();
                            }}
                            title="Editar Experiencia"
                        >
                            <EditWorkExperienceModal
                                doctorId={doctor.id}
                                initialExperiences={doctor.workExperiences}
                                onClose={() => {
                                    setEditExperienceOpen(false);
                                    fetchDoctor();
                                }}
                            />
                        </Modal>
                        <Modal open={editServicesOpen}
                            onClose={() => {
                                setEditServicesOpen(false);
                                fetchDoctor();
                            }} title="Editar Servicios">
                            <EditServicesModal
                                doctorId={doctor.id}
                                initialServices={doctor.doctorServices}
                            />
                        </Modal>
                        <Modal open={editSpecialtiesOpen}
                            onClose={() => {
                                setEditSpecialtiesOpen(false);
                                fetchDoctor();
                            }} title="Editar Especialidades">
                            <EditSpecialtiesModal
                                doctorId={doctor.id}
                                initialServices={doctor.doctorSpecializations}
                            />
                        </Modal>
                        <Modal
                            open={editLanguagesOpen}
                            onClose={() => {
                                setEditLanguagesOpen(false);
                                fetchDoctor();
                            }}
                            title="Editar Idiomas">
                            <EditLanguagesModal
                                doctorId={doctor.id}
                                initialLanguages={doctor.doctorLanguages}
                            />
                            <button
                                className="mt-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                                onClick={() => {
                                    setEditLanguagesOpen(false);
                                    fetchDoctor();
                                }}
                            >
                                Cerrar
                            </button>
                        </Modal>
                    </>
                )}
            </main>
        </div>
    );
};

export default DoctorProfilePage;