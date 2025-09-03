import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/infrastructure/storage/authStore';
import { AppSettings } from '@/shared/AppSettings';

const getLinkClass = (isActive: boolean) =>
	isActive
		? 'text-blue-600 font-medium underline'
		: 'text-gray-600 hover:text-blue-600 transition-colors';

export default function Header() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const { user, logout } = useAuthStore();
	const navigate = useNavigate();
	const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

	const handleLogout = () => {
		logout();
		navigate('/login');
	};

	return (
		<header className="bg-white shadow-md">
			<div className="container mx-auto px-4 py-4 flex justify-between items-center">
				<NavLink to="/" className="text-blue-600 font-bold text-2xl">{AppSettings.appName}</NavLink>

				<button className="md:hidden" onClick={toggleMenu}>
					{isMenuOpen ? <X size={24} /> : <Menu size={24} />}
				</button>

				{/* Desktop Menu */}
				<nav className="hidden md:flex space-x-8">
					<NavLink to="/" className={({ isActive }) => getLinkClass(isActive)}>Inicio</NavLink>
					<NavLink to="/doctors" className={({ isActive }) => getLinkClass(isActive)}>Médicos</NavLink>
					{/* <NavLink to="/appointments" className={({ isActive }) => getLinkClass(isActive)}>Mis Citas</NavLink> */}
					{user?.role?.name === "Admin" && (
						<>
							<NavLink to="/admin" className={({ isActive }) => getLinkClass(isActive)}>Admin</NavLink>
						</>
					)}

					{user?.role?.name === "Doctor" && (
						<>
							<NavLink to="/doctor" className={({ isActive }) => getLinkClass(isActive)}>Perfil</NavLink>
						</>
					)}
				</nav>

				<div className="hidden md:flex items-center space-x-4">
					{user ? (
						<>
							<span className="text-gray-700 text-sm">{user.email}</span>
							<button
								onClick={handleLogout}
								className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors"
							>
								Cerrar sesión
							</button>
						</>
					) : (
						<>
							<NavLink to="/login" className={({ isActive }) => getLinkClass(isActive)}>Iniciar Sesión</NavLink>
							<NavLink to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
								Registrarse
							</NavLink>
						</>
					)}
				</div>
			</div>

			{/* Mobile Menu */}
			{isMenuOpen && (
				<div className="md:hidden bg-white py-4 px-4 shadow-inner">
					<nav className="flex flex-col space-y-4">
						<NavLink to="/" className={({ isActive }) => getLinkClass(isActive)}>Inicio</NavLink>
						<NavLink to="/doctors" className={({ isActive }) => getLinkClass(isActive)}>Médicos</NavLink>
						<NavLink to="/appointments" className={({ isActive }) => getLinkClass(isActive)}>Mis Citas</NavLink>
						<NavLink to="/about" className={({ isActive }) => getLinkClass(isActive)}>Nosotros</NavLink>
						{user?.role?.name === "Admin" && (
							<NavLink to="/admin" className={({ isActive }) => getLinkClass(isActive)}>Admin</NavLink>
						)}
						{user ? (
							<>
								<span className="text-gray-700 text-sm">{user.email}</span>
								<button
									onClick={handleLogout}
									className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors text-center"
								>
									Cerrar sesión
								</button>
							</>
						) : (
							<>
								<NavLink to="/login" className={({ isActive }) => getLinkClass(isActive)}>Iniciar Sesión</NavLink>
								<NavLink to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-center">
									Registrarse
								</NavLink>
							</>
						)}
					</nav>
				</div>
			)}
		</header>
	);
}
