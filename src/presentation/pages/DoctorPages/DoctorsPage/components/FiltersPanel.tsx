import { X } from "lucide-react";

interface FiltersPanelProps {
    onClose?: () => void;
    isMobile?: boolean;
    availability: string[];
    setAvailability: (values: string[]) => void;
    gender: string;
    setGender: (value: string) => void;
}

const AVAILABILITY_OPTIONS = [
    "Disponible hoy",
    "Disponible esta semana",
    "Consulta online"
];

const GENDER_OPTIONS = [
    "Cualquiera",
    "Masculino",
    "Femenino"
];

export const FiltersPanel = ({
    onClose,
    isMobile = false,
    availability,
    setAvailability,
    gender,
    setGender,
}: FiltersPanelProps) => {
    const handleAvailabilityChange = (option: string) => {
        if (availability.includes(option)) {
            setAvailability(availability.filter(a => a !== option));
        } else {
            setAvailability([...availability, option]);
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-md p-4">
            {isMobile && onClose && (
                <div className="flex justify-between items-center mb-4">
                    <h2 className="font-semibold text-lg">Filtros</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <X size={20} />
                    </button>
                </div>
            )}

            {/* Disponibilidad */}
            <div className="mb-6">
                <h3 className="font-medium mb-2">Disponibilidad</h3>
                {AVAILABILITY_OPTIONS.map((label) => (
                    <label key={label} className="flex items-center space-x-2 mb-1">
                        <input
                            type="checkbox"
                            className="form-checkbox text-blue-600 h-5 w-5 rounded"
                            checked={availability.includes(label)}
                            onChange={() => handleAvailabilityChange(label)}
                        />
                        <span>{label}</span>
                    </label>
                ))}
            </div>

            {/* Género */}
            <div>
                <h3 className="font-medium mb-2">Género</h3>
                {GENDER_OPTIONS.map((label) => (
                    <label key={label} className="flex items-center space-x-2 mb-1">
                        <input
                            type="radio"
                            name={`gender${isMobile ? '-mobile' : ''}`}
                            className="form-radio text-blue-600 h-5 w-5"
                            checked={gender === label}
                            onChange={() => setGender(label)}
                        />
                        <span>{label}</span>
                    </label>
                ))}
            </div>
        </div>
    );
};
