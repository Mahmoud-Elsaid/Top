import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '@/services/auth.service';
import type { LoginFormData, RegisterFormData, AuthResponse } from '@/schemas/auth.schema';
import { useNavigate } from 'react-router-dom';
import { getRolesFromToken } from '@/lib/jwt';

const AUTH_KEYS = {
    user: ['auth', 'user'],
};

interface User {
    userId: string;
    userName: string;
    email: string;
    role: string;
    phoneNumber?: string;
    token?: string;
}

// Helper to get initial user from local storage
const getStoredUser = (): User | null => {
    try {
        const stored = localStorage.getItem('user');
        return stored ? JSON.parse(stored) : null;
    } catch {
        return null;
    }
};

const getStoredToken = (): string | null => {
    return localStorage.getItem('token') || localStorage.getItem('accessToken');
};

export const useAuthQuery = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    // Query for user state - serves as the "source of truth"
    const { data: user, isLoading } = useQuery({
        queryKey: AUTH_KEYS.user,
        queryFn: () => getStoredUser(), // In a real app with /me endpoint, this would be an API call
        initialData: getStoredUser,
        staleTime: Infinity, // User data doesn't change often unless explicitly mutated
        gcTime: Infinity,
    });

    const token = getStoredToken();
    const isAuthenticated = !!user && !!token;

    // Login Mutation
    const loginMutation = useMutation({
        mutationFn: async (data: LoginFormData) => {
            const response = await authService.login(data);
            return response;
        },
        onSuccess: (data: AuthResponse) => {
            // Extract roles from token
            const roles = getRolesFromToken(data.token);
            const mainRole = roles.length > 0 ? roles[0] : 'user';

            const userObj: User = {
                userId: data.userId || '',
                userName: data.userName,
                email: data.email,
                role: mainRole, // Use extracted role
                phoneNumber: data.phoneNumber || '',
                token: data.token, // Store token in user object
            };

            // Side effects (LocalStorage)
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(userObj));

            // Also store in dashboard format for AuthContext compatibility
            localStorage.setItem('accessToken', data.token);

            // Update Query Cache
            queryClient.setQueryData(AUTH_KEYS.user, userObj);

            // Notify other parts of the app (like AuthContext)
            window.dispatchEvent(new Event('auth-change'));

            // Redirect based on role: Admin/Boss → Dashboard, others → Home
            if (roles.some(r => ['Admin', 'Boss'].includes(r))) {
                navigate('/dashboard', { replace: true });
            } else {
                navigate('/', { replace: true });
            }
        },
    });

    // Register Mutation
    const registerMutation = useMutation({
        mutationFn: async (data: RegisterFormData) => {
            const response = await authService.register(data);
            return response;
        },
        onSuccess: () => {
            // We NO LONGER store tokens here because the user must login manually
            // to fulfill the "redirect to login" requirement logically.

            // Clear any potential leftover auth state
            localStorage.removeItem('token');
            localStorage.removeItem('accessToken');
            localStorage.removeItem('user');

            queryClient.setQueryData(AUTH_KEYS.user, null);
            window.dispatchEvent(new Event('auth-change'));

            navigate('/login', { replace: true });
        },
    });

    // Logout Function
    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('accessToken'); // Clear dashboard token too
        queryClient.setQueryData(AUTH_KEYS.user, null);
        window.dispatchEvent(new Event('auth-change'));
        navigate('/login', { replace: true });
    };

    return {
        user,
        isAuthenticated,
        isLoading,
        login: loginMutation.mutateAsync,
        register: registerMutation.mutateAsync,
        logout,
        isLoginPending: loginMutation.isPending,
        isRegisterPending: registerMutation.isPending,
        loginError: loginMutation.error,
        registerError: registerMutation.error,
    };
};
