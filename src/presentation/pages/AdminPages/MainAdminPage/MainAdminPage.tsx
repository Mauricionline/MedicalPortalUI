import { NavLink } from "react-router-dom";

export default function MainAdminPage() {
    return (
        <div className="max-w-2xl mx-auto py-10">
            <h1 className="text-3xl font-bold mb-6 text-blue-700">Panel de Administrador</h1>
            <div className="space-y-4">
                <NavLink
                    to="/admin/createdoctor"
                    className="block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors text-lg font-medium"
                >
                    Registrar nuevo médico
                </NavLink>
                <NavLink
                    to="/admin/specialties"
                    className="block bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition-colors text-lg font-medium"
                >
                    Administrar especialidades
                </NavLink>
                <NavLink
                    to="/admin/educationExperiences"
                    className="block bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 transition-colors text-lg font-medium"
                >
                    Administrar experiencias educativas 
                </NavLink>
                <NavLink
                    to="/admin/subscription-types"
                    className="block bg-amber-400 text-white px-6 py-3 rounded-md hover:bg-amber-700 transition-colors text-lg font-medium"
                >
                    Administrar planes de suscripción 
                </NavLink>
                <NavLink
                    to="/admin/doctors"
                    className="block bg-emerald-400 text-white px-6 py-3 rounded-md hover:bg-emerald-700 transition-colors text-lg font-medium"
                >
                    Administrar Doctores
                </NavLink>
            </div>
        </div>
    );
}