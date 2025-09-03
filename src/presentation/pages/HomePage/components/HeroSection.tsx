import { Search } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function HeroSection() {
    return (
        <div className="container mx-auto px-4 md:px-8 text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Encuentra a tu médico ideal y agenda tu cita</h1>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">Conectamos pacientes con los mejores profesionales médicos de forma rápida y sencilla.</p>

            <div className="bg-white rounded-lg p-4 shadow-lg max-w-3xl mx-auto flex justify-center">
                <NavLink
                    to="/doctors"
                    className="flex items-center justify-center bg-blue-800 text-white h-12 px-8 rounded-md hover:bg-blue-700 transition-colors text-lg font-medium"
                    style={{ minWidth: 200 }}
                >
                    <span className="mr-2">Ver doctores</span>
                    <Search className="text-white" size={20} />
                </NavLink>
            </div>
        </div>
    )
}
