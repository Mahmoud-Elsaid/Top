import { Mail, ArrowLeft, Send, AlertCircle } from "lucide-react";
import AuthInput from "./AuthInput";
import AuthButton from "./AuthButton";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema, type ForgotPasswordFormData } from "@/schemas/auth.schema";
import { useAuth } from "@/hooks/useAuth";

const ForgotPasswordForm = () => {
    const { forgotPassword, isLoading, error: authError } = useAuth();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotPasswordFormData>({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: {
            email: "",
        },
    });

    const onSubmit = async (data: ForgotPasswordFormData) => {
        try {
            await forgotPassword(data);
            navigate("/verify-email", { state: { email: data.email } });
        } catch (err) {
            // Error is handled in useAuth
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="flex items-center gap-4 mb-2">
                <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-soft-gray group"
                    title="الرجوع"
                >
                    <ArrowLeft size={20} className="rotate-180 group-hover:-translate-x-1 transition-transform" />
                </button>
            </div>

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
                label="البريد الإلكتروني"
                placeholder="أدخل بريدك الإلكتروني المسجل"
                icon={Mail}
                error={errors.email?.message}
            />

            <AuthButton isLoading={isLoading} type="submit">
                إرسال رابط التعيين
            </AuthButton>

            <div className="text-center">
                <Link
                    to="/login"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-soft-gray hover:text-charcoal transition-colors underline underline-offset-4 decoration-gray-200"
                >
                    <ArrowLeft size={16} className="rotate-180" />
                    تذكرت كلمة المرور؟
                </Link>
            </div>
        </form>
    );
};

export default ForgotPasswordForm;
