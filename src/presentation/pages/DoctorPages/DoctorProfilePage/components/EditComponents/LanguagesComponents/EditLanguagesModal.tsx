import { useEffect, useState } from "react";
import { DoctorLanguageResponse } from "@/domain/doctorLanguage/Responses/DoctorLanguageResponse";
import { LanguageResponse } from "@/domain/language/Responses/LanguageResponse";
import { getAllLanguagesUseCase } from "@/domain/language/useCases/getAllLanguagesUseCase";
import { X } from "lucide-react";
import { addDoctorLanguageUseCase } from "@/domain/doctor/useCases/addDoctorLanguageUseCase";
import { removeDoctorLanguageUseCase } from "@/domain/doctor/useCases/removeDoctorLanguageUseCase";

const PROFICIENCIES = [
    "A1", "A2", "B1", "B2", "C1", "C2", "Nativo"
];

export default function EditLanguagesModal({
    doctorId,
    initialLanguages,
}: {
    doctorId: number;
    initialLanguages: DoctorLanguageResponse[];
}) {
    const [languages, setLanguages] = useState<DoctorLanguageResponse[]>(initialLanguages);
    const [allLanguages, setAllLanguages] = useState<LanguageResponse[]>([]);
    const [selectedLanguageId, setSelectedLanguageId] = useState<string>("");
    const [selectedProficiency, setSelectedProficiency] = useState<string>("");
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);

    useEffect(() => {
        fetchLanguages();
    }, []);

    const fetchLanguages = async () => {
        try {
            const res = await getAllLanguagesUseCase();
            setAllLanguages(res.data);
        } catch {
            setAllLanguages([]);
        }
    };

    // Agregar idioma al doctor
    const handleAddLanguage = async () => {
        if (!selectedLanguageId || !selectedProficiency) return;
        setLoading(true);
        setApiError(null);
        try {
            await addDoctorLanguageUseCase({
                doctorId,
                languageId: Number(selectedLanguageId),
                proficiency: selectedProficiency,
            });
            const addedLanguage = allLanguages.find(l => l.id === Number(selectedLanguageId));
            if (addedLanguage) {
                setLanguages([
                    ...languages,
                    {
                        languageId: addedLanguage.id,
                        language: addedLanguage,
                        proficiency: selectedProficiency,
                    }
                ]);
            }
            setSelectedLanguageId("");
            setSelectedProficiency("");
            setLoading(false);
        } catch (e: any) {
            setApiError(e?.response?.data?.message || "Error al agregar idioma");
            setLoading(false);
        }
    };

    // Eliminar idioma del doctor
    const handleDelete = async (languageId: number) => {
        setLoading(true);
        setApiError(null);
        try {
            await removeDoctorLanguageUseCase({
                doctorId,
                languageId,
            });
            setLanguages(languages.filter(l => l.language.id !== languageId));
            setLoading(false);
        } catch (e: any) {
            setApiError(e?.response?.data?.message || "Error al eliminar idioma");
            setLoading(false);
        }
    };

    // Idiomas que el doctor aún NO tiene
    const availableLanguages = allLanguages.filter(
        l => !languages.some(dl => dl.language.id === l.id)
    );

    return (
        <div>
            <div className="mb-4">
                <label className="block font-medium mb-1">Agregar idioma</label>
                <div className="flex gap-2">
                    <select
                        className="border rounded px-3 py-2"
                        value={selectedLanguageId}
                        onChange={e => setSelectedLanguageId(e.target.value)}
                        disabled={loading}
                    >
                        <option value="">Selecciona un idioma</option>
                        {availableLanguages.map(language => (
                            <option key={language.id} value={language.id}>
                                {language.name}
                            </option>
                        ))}
                    </select>
                    <select
                        className="border rounded px-3 py-2"
                        value={selectedProficiency}
                        onChange={e => setSelectedProficiency(e.target.value)}
                        disabled={loading}
                    >
                        <option value="">Proficiencia</option>
                        {PROFICIENCIES.map(p => (
                            <option key={p} value={p}>{p}</option>
                        ))}
                    </select>
                    <button
                        className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                        onClick={handleAddLanguage}
                        disabled={loading || !selectedLanguageId || !selectedProficiency}
                        type="button"
                    >
                        Agregar
                    </button>
                </div>
            </div>
            {apiError && (
                <div className="text-red-600 text-sm mb-2">{apiError}</div>
            )}
            <div className="space-y-4">
                {languages.map((lang) => (
                    <div key={lang.languageId} className="border rounded p-4 bg-gray-50 flex justify-between items-center relative">
                        <div>
                            <div className="font-semibold">{lang.language.name}</div>
                            <div className="text-gray-600 text-sm">Proficiencia: {lang.proficiency}</div>
                        </div>
                        <button
                            className="text-red-500 hover:text-red-700"
                            onClick={() => handleDelete(lang.language.id)}
                            disabled={loading}
                            title="Eliminar"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}