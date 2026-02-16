import { useState, useEffect } from "react";
import { Lock, UserCircle, Shield, ArrowRight, AlertCircle } from "lucide-react";
import AuthInput from "./AuthInput";
import AuthButton from "./AuthButton";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormData } from "@/schemas/auth.schema";
import { useAuth } from "@/hooks/useAuth";
import { motion, AnimatePresence } from "framer-motion";

const AdminLoginForm = () => {
    const { login, isLoading, error: authError, clearError } = useAuth();

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        mode: "onChange",
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const email = watch("email");
    const password = watch("password");

    useEffect(() => {
        if (authError) clearError();
    }, [email, password]);

    const onSubmit = async (data: LoginFormData) => {
        try {
            await login(data);
        } catch (err) {
            // Error handled in useAuth
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3 p-4 bg-charcoal text-white rounded-2xl mb-8">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                    <Shield size={20} className="text-wood-brown" />
                </div>
                <div>
                    <h3 className="text-sm font-bold tracking-tight">وصول الموظفين فقط</h3>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">مستوى الأمان 4</p>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <AnimatePresence>
                    {authError && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="bg-destructive/10 border border-destructive/20 text-destructive rounded-xl p-3 flex items-start gap-3 text-sm"
                        >
                            <AlertCircle className="shrink-0 mt-0.5" size={18} />
                            <span>{authError}</span>
                        </motion.div>
                    )}
                </AnimatePresence>

                <AuthInput
                    {...register("email")}
                    label="اسم المستخدم / الكود"
                    placeholder="أدخل كود الموظف"
                    icon={UserCircle}
                    error={errors.email?.message}
                />

                <AuthInput
                    {...register("password")}
                    label="كلمة المرور الأمنية"
                    type="password"
                    placeholder="••••••••"
                    icon={Lock}
                    error={errors.password?.message}
                />

                <AuthButton isLoading={isLoading} variant="secondary" className="mt-4">
                    تحقق من الهوية
                    {!isLoading && <ArrowRight size={18} className="rotate-180" />}
                </AuthButton>

                <div className="text-center pt-2">
                    <Link
                        to="/"
                        className="text-xs font-medium text-soft-gray hover:text-charcoal transition-colors underline underline-offset-4 decoration-gray-200"
                    >
                        العودة لمتجر الواجهة
                    </Link>
                </div>
            </form>
        </div>
    );
};

export default AdminLoginForm;
