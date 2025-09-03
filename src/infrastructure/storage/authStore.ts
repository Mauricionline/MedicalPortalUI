import { UserResponse } from '@/domain/User/Responses/UserResponse';
import { create, StateCreator } from 'zustand';

interface AuthState {
	user: UserResponse | null;
	token: string | null;
	isLoading: boolean;
	login: (user: UserResponse, token: string) => void;
	logout: () => void;
	getUser: (user: UserResponse) => void;
	setLoading: (value: boolean) => void;
}

const authStoreCreator: StateCreator<AuthState> = (set) => ({
	user: null,
	token: null,
	isLoading: true,
	setLoading: (value) => set({ isLoading: value }),

	login: (user, token) => {
		localStorage.setItem('token', token);
		set({ user, token });
	},

	getUser: (user) => {
		const token = localStorage.getItem('token');
		if (token) {
			set({ user, token });
		}
	},

	logout: () => {
		localStorage.removeItem('token');
		set({ user: null, token: null });
	},
});

export const useAuthStore = create<AuthState>(authStoreCreator);
