import { useAuthQuery } from '@/hooks/queries/useAuthQuery';
import { authService } from '@/services/auth.service';
import type { LoginFormData, RegisterFormData, ForgotPasswordFormData, ResetPasswordFormData } from '@/schemas/auth.schema';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const useAuth = () => {
    const navigate = useNavigate();
    const {
        user,
        isAuthenticated,
        isLoading: isAuthLoading,
        login: loginMutation,
        register: registerMutation,
        logout,
        loginError,
        registerError,
        isLoginPending,
        isRegisterPending,
    } = useAuthQuery();

    // Local loading state for forgot/reset password
    const [localError, setLocalError] = useState<string | null>(null);
    const [localLoading, setLocalLoading] = useState(false);

    const forgotPassword = async (data: ForgotPasswordFormData) => {
        setLocalLoading(true);
        setLocalError(null);
        try {
            await authService.forgotPassword(data);
        } catch (err: any) {
            setLocalError(err.message || 'فشل إرسال طلب إعادة تعيين كلمة المرور');
            throw err;
        } finally {
            setLocalLoading(false);
        }
    };

    const verifyOTP = async (email: string, otp: string) => {
        setLocalLoading(true);
        setLocalError(null);
        try {
            const response = await authService.verifyOTP(email, otp);
            return response;
        } catch (err: any) {
            setLocalError(err.message || 'فشل التحقق من الرمز');
            throw err;
        } finally {
            setLocalLoading(false);
        }
    };

    const resetPassword = async (data: ResetPasswordFormData) => {
        setLocalLoading(true);
        setLocalError(null);
        try {
            await authService.resetPassword(data);
            navigate('/login');
        } catch (err: any) {
            setLocalError(err.message || 'فشل إعادة تعيين كلمة المرور');
            throw err;
        } finally {
            setLocalLoading(false);
        }
    };

    const login = async (data: LoginFormData) => {
        setLocalError(null);
        try {
            return await loginMutation(data);
        } catch (err: any) {
            setLocalError(err.message || 'بيانات الدخول غير صحيحة');
            throw err;
        }
    };

    const register = async (data: RegisterFormData) => {
        setLocalError(null);
        try {
            return await registerMutation(data);
        } catch (err: any) {
            setLocalError(err.message || 'فشل إنشاء الحساب');
            throw err;
        }
    };

    const unifiedError = localError || (loginError as any)?.message || (registerError as any)?.message;

    const clearError = () => {
        setLocalError(null);
        // Note: mutation errors usually clear on next mutation or can be reset via queryClient
    };

    return {
        login,
        register,
        forgotPassword,
        verifyOTP,
        resetPassword,
        logout,
        isAuthenticated,
        user,
        token: localStorage.getItem('accessToken'),
        isLoading: localLoading || isAuthLoading || isLoginPending || isRegisterPending,
        error: unifiedError,
        clearError,
    };
};
