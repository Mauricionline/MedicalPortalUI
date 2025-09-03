import { useEffect, useState, useRef, useCallback } from 'react';
import { DoctorCard } from './components/DoctorCard';
import { FiltersPanel } from './components/FiltersPanel';
import { SearchBar } from './components/SearchBar';
import { DoctorListResponse } from '@/domain/doctor/Responses/GetDoctorResponse';
import { SpecializationResponse } from '@/domain/specialty/Responses/SpecializationResponse';
import { getSpecialtiesUseCase } from '@/domain/specialty/useCases/getSpecialtiesUseCase';
import { getDoctorsUseCase } from '@/domain/doctor/useCases/getDoctorsUseCase';

const PAGE_SIZE = 10;

const DoctorsPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [specialtyFilter, setSpecialtyFilter] = useState('');
    const [isFiltersOpen, setIsFiltersOpen] = useState(false);
    const [specialties, setSpecialties] = useState<SpecializationResponse[]>([]);

    const [doctors, setDoctors] = useState<DoctorListResponse[]>([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);

    // Filtros adicionales
    const [availability, setAvailability] = useState<string[]>([]);
    const [gender, setGender] = useState("Cualquiera");

    const observer = useRef<IntersectionObserver | null>(null);
    const lastDoctorRef = useCallback(
        (node: HTMLDivElement | null) => {
            if (loading) return;
            if (observer.current) observer.current.disconnect();
            observer.current = new IntersectionObserver(entries => {
                if (entries[0].isIntersecting && hasMore) {
                    setPage(prev => prev + 1);
                }
            });
            if (node) observer.current.observe(node);
        },
        [loading, hasMore]
    );

    useEffect(() => {
        fetchSpecialties();
    }, []);

    useEffect(() => {
        setDoctors([]);
        setPage(1);
        setHasMore(true);
    }, [searchTerm, specialtyFilter, availability, gender]);

    useEffect(() => {
        fetchDoctors();
        // eslint-disable-next-line
    }, [page, searchTerm, specialtyFilter, availability, gender]);

    const toggleFilters = () => {
        setIsFiltersOpen(!isFiltersOpen);
    };

    const fetchSpecialties = async () => {
        const data = await getSpecialtiesUseCase();
        setSpecialties(data.data);
    };

    const fetchDoctors = async () => {
        setLoading(true);
        // Aquí puedes mapear los filtros de disponibilidad y género a los parámetros de tu API si lo soporta
        const data = await getDoctorsUseCase(
            searchTerm,
            specialtyFilter ? Number(specialtyFilter) : undefined,
			gender,
            page,
            PAGE_SIZE
            // Puedes agregar más filtros aquí si tu backend los soporta
        );
        const newDoctors = data.data.items;
        setDoctors(prev => page === 1 ? newDoctors : [...prev, ...newDoctors]);
        setHasMore(newDoctors.length === PAGE_SIZE);
        setLoading(false);
    };

    const handleSearch = () => {
        setDoctors([]);
        setPage(1);
        setHasMore(true);
        // fetchDoctors() se llamará automáticamente por el useEffect
    };

    return (
        <div>
            <main className="container mx-auto px-4 py-8">
                <h1 className="text-2xl md:text-3xl font-bold mb-6">Buscar Médicos</h1>

                <div className="bg-white rounded-lg p-4 shadow-md mb-6">
                    <SearchBar
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        specialtyFilter={specialtyFilter}
                        setSpecialtyFilter={setSpecialtyFilter}
                        specialties={specialties}
                        onSearch={handleSearch}
                    />
                </div>

                <div className="flex flex-col lg:flex-row gap-6">
                    <div className="hidden lg:block w-64 self-start">
                        <FiltersPanel
                            availability={availability}
                            setAvailability={setAvailability}
                            gender={gender}
                            setGender={setGender}
                        />
                    </div>

                    {isFiltersOpen && (
                        <div className="lg:hidden mb-4">
                            <FiltersPanel
                                isMobile
                                onClose={toggleFilters}
                                availability={availability}
                                setAvailability={setAvailability}
                                gender={gender}
                                setGender={setGender}
                            />
                        </div>
                    )}

                    <div className="flex-grow">
                        <h2 className="text-lg font-semibold mb-4">{doctors.length} médicos encontrados</h2>

                        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3 flex-1">
                            {doctors.map((doctor, idx) => {
                                if (doctors.length === idx + 1) {
                                    return (
                                        <div ref={lastDoctorRef} key={doctor.id}>
                                            <DoctorCard doctor={doctor} />
                                        </div>
                                    );
                                }
                                return <DoctorCard key={doctor.id} doctor={doctor} />;
                            })}
                        </div>

                        {loading && (
                            <div className="flex justify-center py-8">
                                <span className="text-gray-500">Cargando más médicos...</span>
                            </div>
                        )}
                        {!hasMore && !loading && (
                            <div className="flex justify-center py-8">
                                <span className="text-gray-400">No hay más médicos para mostrar.</span>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DoctorsPage;