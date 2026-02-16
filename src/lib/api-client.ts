/**
 * PRODUCTION-READY CENTRALIZED API CLIENT
 * 
 * Features:
 * - Automatic token injection (via localStorage)
 * - 401 error handling
 * - Request/response interceptors
 * - Type-safe error handling
 */

import axios, { AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';

/**
 * Maps common authentication error messages to user-friendly Arabic strings
 */
const authErrorMapper = (message: string): string => {
    const msg = message.toLowerCase();

    if (msg.includes('password') || msg.includes('كلمة المرور')) {
        return 'كلمة المرور غير صحيحة';
    }
    if (msg.includes('email') || msg.includes('user not found') || msg.includes('البريد')) {
        return 'البريد الإلكتروني غير صحيح';
    }
    if (msg.includes('invalid credentials') || msg.includes('unauthorized') || msg.includes('غير صحيح')) {
        return 'بيانات الدخول غير صحيحة';
    }

    return message;
};

// ... (lines 14-102 remain unchanged, but I need to target specific blocks)
// I will split this into two replacement chunks for better precision.
import { API_BASE_URL as BASE_URL } from '@/lib/constants';

const API_BASE_URL = BASE_URL ? `${BASE_URL}/api/` : '/api/';

// Create singleton axios instance
const apiClient: AxiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 30000, // 30 second timeout
});

// Track if we're currently refreshing to prevent loops
let isRefreshing = false;

/**
 * REQUEST INTERCEPTOR
 * Automatically injects the Bearer token from localStorage
 */
apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        // Check both common token keys for maximum compatibility
        const token = localStorage.getItem('token') || localStorage.getItem('accessToken');

        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error: AxiosError) => {
        return Promise.reject(error);
    }
);

/**
 * RESPONSE INTERCEPTOR
 * Handles errors and 401 unauthorized responses
 */
apiClient.interceptors.response.use(
    (response) => {
        // Reset refresh flag on successful response
        isRefreshing = false;
        return response;
    },
    async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

        // Handle 401 Unauthorized - Token expired or invalid
        if (error.response?.status === 401 && !originalRequest._retry && !isRefreshing) {
            // Check if we truly have no token
            const token = localStorage.getItem('token') || localStorage.getItem('accessToken');

            // If we have a token but get 401, it might be a specific controller return or a slightly off claim.
            // We should only logout if we are reasonably sure the session is actually dead.
            // For now, let's keep the logout but make it a bit more conditional or informative.
            if (token) {
                // Determine if this is a "hard" 401 (e.g. from middleware) or a "soft" 401 (from controller body)
                const errorData = error.response?.data as any;
                const isSessionExpired = !errorData?.message ||
                    errorData.message.toLowerCase().includes('expired') ||
                    errorData.message.toLowerCase().includes('authorized');

                if (isSessionExpired) {
                    isRefreshing = true;
                    originalRequest._retry = true;

                    // Clear auth state
                    localStorage.removeItem('accessToken');
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');

                    // Notify the app
                    window.dispatchEvent(new Event('auth:logout'));
                    window.dispatchEvent(new Event('auth-change'));

                    return Promise.reject(new Error('انتهت جلستك فعلياً. يرجى تسجيل الدخول مرة أخرى.'));
                }
            } else {
                // No token at all, check if it was a login attempt
                if (originalRequest.url?.includes('Account/Login')) {
                    return Promise.reject(new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة.'));
                }
                // Definitely unauthorized for a protected resource
                return Promise.reject(new Error('يجب تسجيل الدخول لإتمام هذا الإجراء.'));
            }
        }

        // Handle network errors
        if (error.message === 'Network Error') {
            return Promise.reject(new Error('خطأ في الاتصال بالشبكة. تحقق من اتصالك بالإنترنت.'));
        }

        // Handle timeout errors
        if (error.code === 'ECONNABORTED') {
            return Promise.reject(new Error('انتهت مهلة الطلب. حاول مرة أخرى.'));
        }

        // Extract error message from response
        const errorData = error.response?.data as {
            message?: string;
            error?: string;
            errors?: Record<string, string[]>;
            title?: string;
        } | string | undefined;

        let message: string;
        if (typeof errorData === 'string') {
            message = errorData;
        } else if (errorData && typeof errorData === 'object') {
            // Handle validation errors (e.g., from ASP.NET Core ModelState)
            if (errorData.errors && typeof errorData.errors === 'object') {
                const validationErrors = Object.values(errorData.errors).flat();
                message = validationErrors.join('\n') || 'خطأ في البيانات المدخلة';
            } else {
                message = errorData.message || errorData.error || errorData.title || 'حدث خطأ غير متوقع';
            }
        } else {
            message = error.message || 'حدث خطأ غير متوقع';
        }

        // Apply auth error mapping for 400 and 401 errors
        if (error.response?.status === 400 || error.response?.status === 401) {
            message = authErrorMapper(message);
        }

        // Log error for debugging (remove in production or use proper logging service)
        if (import.meta.env.MODE === 'development') {
            console.error('API Error:', {
                url: originalRequest?.url,
                method: originalRequest?.method,
                status: error.response?.status,
                message,
                data: error.response?.data,
            });
        }

        return Promise.reject(new Error(message));
    }
);

export default apiClient;
