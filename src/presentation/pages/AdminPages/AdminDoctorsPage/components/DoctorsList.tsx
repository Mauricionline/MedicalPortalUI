import { useState } from "react";
import { Search, UserPlus } from "lucide-react";
import { DoctorListResponse } from "@/domain/doctor/Responses/GetDoctorResponse";
import { useNavigate } from "react-router-dom";

type Props = {
    doctors: DoctorListResponse[];
};

const DoctorsList = ({ doctors }: Props) => {
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    const filteredDoctors = doctors.filter(
        (doctor) =>
            doctor.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doctor.address.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDoctorClick = (slug: string) => {
        navigate(`/admin/doctor/${slug}`);
    };

    const getInitials = (fullName: string) => {
        return fullName
            .split(" ")
            .map((name) => name[0])
            .join("")
            .substring(0, 2)
            .toUpperCase();
    };

    return (
        <div className="min-h-screen bg-background p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h1 className="text-3xl font-bold text-text-primary">
                                Administrar Doctores
                            </h1>
                            <p className="text-text-secondary mt-2">
                                Gestiona la información de los médicos registrados
                            </p>
                        </div>
                        <button className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors">
                            <UserPlus size={20} />
                            Agregar Doctor
                        </button>
                    </div>

                    {/* Barra de búsqueda */}
                    <div className="relative">
                        <Search
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary"
                            size={20}
                        />
                        <input
                            type="text"
                            placeholder="Buscar por nombre o dirección..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-text-secondary/30 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-primary"
                        />
                    </div>
                </div>

                {/* Lista de doctores */}
                <div className="bg-card rounded-lg shadow-sm border border-text-secondary/20">
                    <div className="px-6 py-4 border-b border-text-secondary/20">
                        <h2 className="text-lg font-semibold text-text-primary">
                            Lista de Doctores ({filteredDoctors.length})
                        </h2>
                    </div>

                    <div className="divide-y divide-text-secondary/20">
                        {filteredDoctors.map((doctor) => (
                            <div
                                key={doctor.id}
                                onClick={() => handleDoctorClick(doctor.slug)}
                                className="px-6 py-4 hover:bg-primary-light/10 cursor-pointer transition-colors group"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        {/* Avatar */}
                                        <div className="flex-shrink-0">
                                            {doctor.profilePicture ? (
                                                <img
                                                    className="h-12 w-12 rounded-full object-cover ring-2 ring-text-secondary/20"
                                                    src={doctor.profilePicture}
                                                    alt={doctor.fullName}
                                                />
                                            ) : (
                                                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white font-semibold">
                                                    {getInitials(doctor.fullName)}
                                                </div>
                                            )}
                                        </div>

                                        {/* Información del doctor */}
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-text-primary truncate">
                                                {doctor.fullName}
                                            </p>
                                            <p className="text-sm text-text-secondary truncate">
                                                {doctor.address}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredDoctors.length === 0 && (
                        <div className="px-6 py-12 text-center">
                            <div className="mx-auto h-12 w-12 text-text-secondary">
                                <Search size={48} />
                            </div>
                            <h3 className="mt-2 text-sm font-medium text-text-primary">
                                No se encontraron doctores
                            </h3>
                            <p className="mt-1 text-sm text-text-secondary">
                                {searchTerm
                                    ? "Intenta con otros términos de búsqueda"
                                    : "No hay doctores registrados"}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export { DoctorsList };
