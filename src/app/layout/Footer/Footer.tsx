import { AppSettings } from "@/shared/AppSettings";
import { NavLink } from "react-router-dom";

const getLinkClass = (isActive: boolean) =>
    isActive
        ? "text-white underline"
        : "text-gray-400 hover:text-white transition-colors";

export default function Footer() {
    return (
        <footer className="bg-gray-800 text-white py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">{AppSettings.appName}</h3>
                        <p className="text-gray-400">Conectando pacientes con los mejores profesionales médicos desde 2025.</p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Enlaces rápidos</h4>
                        <ul className="space-y-2">
                            <li><NavLink to="/" className={({ isActive }) => getLinkClass(isActive)}>Inicio</NavLink></li>
                            <li><NavLink to="/doctors" className={({ isActive }) => getLinkClass(isActive)}>Buscar médicos</NavLink></li>
                            <li><NavLink to="/about" className={({ isActive }) => getLinkClass(isActive)}>Sobre nosotros</NavLink></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2">
                            <li><NavLink to="/terms" className={({ isActive }) => getLinkClass(isActive)}>Términos de uso</NavLink></li>
                            <li><NavLink to="/privacy" className={({ isActive }) => getLinkClass(isActive)}>Política de privacidad</NavLink></li>
                            <li><NavLink to="/cookies" className={({ isActive }) => getLinkClass(isActive)}>Política de cookies</NavLink></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Contacto</h4>
                        <ul className="space-y-2">
                            <li className="text-gray-400">contacto@mediconnect.com</li>
                            <li className="text-gray-400">+34 123 456 789</li>
                            <li className="text-gray-400">Calle Principal 123, Ciudad</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
                    <p>&copy; {new Date().getFullYear()} {AppSettings.appName}. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
