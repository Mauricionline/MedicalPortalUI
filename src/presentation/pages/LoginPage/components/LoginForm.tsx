import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { NavLink, useNavigate } from 'react-router-dom';
import { loginUseCase } from '@/domain/User/useCases/LoginUseCase';
import { useAuthStore } from '@/infrastructure/storage/authStore';
import { userService } from '@/infrastructure/api/userService';
import { useState } from 'react';

const loginSchema = z.object({
	email: z.string().email('Correo electrónico inválido'),
	password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
	remember: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const LoginForm = () => {

	const navigate = useNavigate();

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<LoginFormValues>({
		resolver: zodResolver(loginSchema),
	});

	const [loginError, setLoginError] = useState('');

	const onSubmit = async (data: LoginFormValues) => {
		setLoginError('');
		try {
			const { user, token } = await loginUseCase(
				{ email: data.email, password: data.password },
				userService
			);
			useAuthStore.getState().login(user, token);
			navigate('/');
		} catch (error: any) {
			setLoginError('Credenciales incorrectas. Inténtalo de nuevo.');
		}
	};

	return (
		<form
			onSubmit={handleSubmit(onSubmit)}
			className="relative space-y-6 w-full max-w-md p-6 bg-white rounded-md"
		>
			{isSubmitting && (
				<div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center z-10 rounded-md">
					<svg
						className="animate-spin h-8 w-8 text-highlight"
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
					>
						<circle
							className="opacity-25"
							cx="12"
							cy="12"
							r="10"
							stroke="currentColor"
							strokeWidth="4"
						/>
						<path
							className="opacity-75"
							fill="currentColor"
							d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
						/>
					</svg>
				</div>
			)}

			<div>
				<label className="block text-sm font-medium text-gray-700 mb-1">
					Correo electrónico
				</label>
				<input
					type="email"
					{...register('email')}
					disabled={isSubmitting}
					className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight"
					placeholder="correo@ejemplo.com"
				/>
				{errors.email && (
					<p className="text-sm text-danger mt-1">{errors.email.message}</p>
				)}
			</div>

			<div>
				<label className="block text-sm font-medium text-gray-700 mb-1">
					Contraseña
				</label>
				<input
					type="password"
					{...register('password')}
					disabled={isSubmitting}
					className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight"
					placeholder="••••••••"
				/>
				{errors.password && (
					<p className="text-sm text-error mt-1">{errors.password.message}</p>
				)}
			</div>

			<div className="flex items-center justify-between">
				<label className="flex items-center gap-2 text-sm text-gray-700">
					<input
						type="checkbox"
						{...register('remember')}
						className="accent-highlight"
						disabled={isSubmitting}
					/>
					Recuérdame
				</label>
				<NavLink
					to="/forgot-password"
					className="text-sm text-blue-600 hover:underline"
				>
					¿Olvidaste tu contraseña?
				</NavLink>
			</div>

			{loginError && (
				<p className="text-sm text-red-500 text-center mt-2">{loginError}</p>
			)}

			<button
				type="submit"
				disabled={isSubmitting}
				className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors cursor-pointer disabled:cursor-not-allowed"
			>
				Iniciar sesión
			</button>
		</form>
	);
};

export default LoginForm;
