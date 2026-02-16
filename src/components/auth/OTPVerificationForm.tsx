import { useState } from "react";
import { ArrowLeft, CheckCircle2, RotateCcw, AlertCircle } from "lucide-react";
import AuthButton from "./AuthButton";
import OTPInput from "./OTPInput";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

const OTPVerificationForm = () => {
    const { verifyOTP, isLoading: authLoading, error: authError } = useAuth();
    const [isSuccess, setIsSuccess] = useState(false);
    const [otp, setOtp] = useState("");
    const [resetToken, setResetToken] = useState("");
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email || "";

    const handleComplete = (code: string) => {
        setOtp(code);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (otp.length !== 6) return;

        try {
            const response = await verifyOTP(email, otp);
            setResetToken(response.resetToken);
            setIsSuccess(true);
        } catch (err) {
            // Error is handled in useAuth/AuthContext
        }
    };

    if (isSuccess) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6"
            >
                <div className="w-20 h-20 bg-olive/10 text-olive rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={40} />
                </div>
                <div className="space-y-2">
                    <h2 className="text-xl font-bold text-charcoal">تم توثيق الرمز</h2>
                    <p className="text-sm text-soft-gray">
                        لقد تم التحقق من الرمز بنجاح. يمكنك الآن تعيين كلمة مرور جديدة.
                    </p>
                </div>
                <AuthButton onClick={() => navigate("/reset-password", { state: { email, token: resetToken } })}>
                    استمرار لتعيين كلمة المرور
                </AuthButton>
            </motion.div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex items-center gap-4 -mt-4 mb-2">
                <button
                    type="button"
                    onClick={() => navigate("/verify-email", { state: { email } })}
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

            <div className="text-center space-y-2">
                <h2 className="text-xl font-bold text-charcoal tracking-tight">أدخل رمز التحقق</h2>
                <p className="text-sm text-soft-gray leading-relaxed">
                    تم إرسال رمز مكون من 6 أرقام إلى <br />
                    <span className="font-bold text-charcoal">{email || "بريدك الإلكتروني"}</span>
                </p>
            </div>

            <div className="space-y-4">
                <OTPInput length={6} onComplete={handleComplete} error={!!authError} />

                <div className="flex justify-center">
                    <button
                        type="button"
                        className="text-sm font-semibold text-wood-brown hover:text-wood-brown/80 flex items-center gap-2"
                    >
                        <RotateCcw size={14} />
                        إعادة إرسال الرمز
                    </button>
                </div>
            </div>

            <AuthButton isLoading={authLoading} disabled={otp.length !== 6}>
                تحقق من الرمز
            </AuthButton>
        </form>
    );
};

export default OTPVerificationForm;
