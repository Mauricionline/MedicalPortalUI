import { SpecializationResponse } from '@/domain/specialty/Responses/SpecializationResponse';
import { Search } from 'lucide-react';

type Props = {
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    specialtyFilter: string;
    setSpecialtyFilter: (specialty: string) => void;
    specialties: SpecializationResponse[];
    onSearch: () => void;
};

export const SearchBar = ({
    searchTerm,
    setSearchTerm,
    specialtyFilter,
    setSpecialtyFilter,
    specialties,
    onSearch,
}: Props) => {
    return (
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
            <div className="flex-grow relative">
                <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                    type="text"
                    placeholder="Buscar por nombre o especialidad"
                    className="pl-10 w-full h-12 rounded-md border-gray-300 border focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={e => { if (e.key === "Enter") onSearch(); }}
                />
            </div>
            <select
                className="md:w-64 h-12 rounded-md border-gray-300 border focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={specialtyFilter}
                onChange={(e) => setSpecialtyFilter(e.target.value)}
            >
                <option value="">Todas las especialidades</option>
                {specialties.map((specialty) => (
                    <option key={specialty.id} value={specialty.id}>{specialty.name}</option>
                ))}
            </select>
            <button
                className="bg-blue-600 text-white h-12 px-6 rounded-md hover:bg-blue-700 transition-colors"
                onClick={onSearch}
            >
                Buscar
            </button>
        </div>
    );
};
