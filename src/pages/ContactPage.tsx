import { useState } from 'react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react'
import { useFooterQuery } from '@/hooks/queries/useFooterQuery'
import { Helmet } from 'react-helmet-async'

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
    }),
}

import SEO from '@/components/shared/SEO'
import BreadcrumbSchema from '@/components/shared/BreadcrumbSchema'

export default function ContactPage() {
    const { footer } = useFooterQuery()

    const contact = footer?.contact || {
        phone: '+20 103 257 8410',
        email: 'info@tophome.eg',
        address: 'القاهرة، مصر',
        workingHoursWeekdays: 'السبت - الخميس: 10ص - 10م',
        workingHoursFriday: 'الجمعة: 2م - 10م',
        whatsAppNumber: '01050511613'
    }

    const contactCards = [
        { icon: Phone, title: 'اتصل بنا', details: [contact.phone, contact.secondaryPhone].filter(Boolean) as string[], color: 'text-blue-500', bgColor: 'bg-blue-50 dark:bg-blue-900/20', hoverBorder: 'group-hover:border-blue-200 dark:group-hover:border-blue-800', glowColor: 'group-hover:shadow-blue-100/50 dark:group-hover:shadow-blue-900/20' },
        { icon: Mail, title: 'البريد الإلكتروني', details: [contact.email, contact.secondaryEmail].filter(Boolean) as string[], color: 'text-emerald-500', bgColor: 'bg-emerald-50 dark:bg-emerald-900/20', hoverBorder: 'group-hover:border-emerald-200 dark:group-hover:border-emerald-800', glowColor: 'group-hover:shadow-emerald-100/50 dark:group-hover:shadow-emerald-900/20' },
        { icon: MapPin, title: 'العنوان', details: [contact.address, contact.city, contact.country].filter(Boolean) as string[], color: 'text-rose-500', bgColor: 'bg-rose-50 dark:bg-rose-900/20', hoverBorder: 'group-hover:border-rose-200 dark:group-hover:border-rose-800', glowColor: 'group-hover:shadow-rose-100/50 dark:group-hover:shadow-rose-900/20' },
        { icon: Clock, title: 'ساعات العمل', details: [contact.workingHoursWeekdays, contact.workingHoursFriday].filter(Boolean) as string[], color: 'text-amber-500', bgColor: 'bg-amber-50 dark:bg-amber-900/20', hoverBorder: 'group-hover:border-amber-200 dark:group-hover:border-amber-800', glowColor: 'group-hover:shadow-amber-100/50 dark:group-hover:shadow-amber-900/20' },
    ]

    const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        await new Promise(resolve => setTimeout(resolve, 1500))
        setIsSubmitting(false)
        setSubmitted(true)
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
        setTimeout(() => setSubmitted(false), 5000)
    }

    const whatsappLink = `https://wa.me/${(contact.whatsAppNumber || contact.phone).replace(/[^0-9]/g, '')}?text=${encodeURIComponent(contact.whatsAppMessage || 'مرحباً، أود الاستفسار عن...')}`

    const pageTitle = "تواصل معنا | TOP HOME - نحن هنا لخدمتكم";
    const pageDescription = "تواصل مع فريق TOP HOME للاستفسارات والطلبات. نحن هنا لمساعدتك عبر الهاتف، واتساب، أو زيارة معارضنا. جودة تليق بمنزلك.";

    return (
        <main className="min-h-screen bg-white">
            <SEO
                title={pageTitle}
                description={pageDescription}
                canonical="https://top-home-web-kf7g.vercel.app/contact"
            />
            <BreadcrumbSchema
                items={[
                    { name: 'الرئيسية', item: '/' },
                    { name: 'تواصل معنا', item: '/contact' }
                ]}
            />
            {/* Hero */}
            <section className="relative bg-gradient-to-br from-[#1B2A4A] to-[#0f1b33] text-white pt-32 pb-24 overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
                </div>
                <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-[120px]" />
                <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />

                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }}
                        className="max-w-3xl mx-auto text-center"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold mb-6 border border-white/10 shadow-md hover:shadow-lg transition-all"
                        >
                            <MessageCircle size={14} />
                            <span>نحن هنا لمساعدتك</span>
                        </motion.div>
                        <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
                            {contact.contactPageTitle || <>تواصل <span className="text-[#D4AF37]">معنا</span></>}
                        </h1>
                        <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl mx-auto">
                            {contact.contactPageSubtitle || 'نسعد بتلقي استفساراتك واقتراحاتك. فريقنا جاهز لمساعدتك.'}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 -mt-14 relative z-10">
                        {contactCards.map((info, i) => {
                            const cardContent = (
                                <div className={`group bg-white rounded-2xl shadow-xl border border-gray-100 p-6 text-center h-full
                                    hover:shadow-2xl ${info.glowColor} ${info.hoverBorder} transition-all duration-500`}>
                                    <motion.div
                                        whileHover={{ scale: 1.15, rotate: 6 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                                        className={`w-14 h-14 ${info.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md hover:shadow-xl`}
                                    >
                                        <info.icon className={`w-7 h-7 ${info.color}`} />
                                    </motion.div>
                                    <h3 className="font-bold text-gray-900 mb-2 text-lg">{info.title}</h3>
                                    {info.details.map((detail, j) => (
                                        <p key={j} className="text-sm text-gray-500 leading-relaxed">{detail}</p>
                                    ))}
                                </div>
                            )
                            return (
                                <motion.div
                                    key={i}
                                    custom={i}
                                    variants={cardVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    whileHover={{ y: -8 }}
                                >
                                    {info.title === 'العنوان' && contact.locationUrl ? (
                                        <a href={contact.locationUrl} target="_blank" rel="noreferrer">
                                            {cardContent}
                                        </a>
                                    ) : (
                                        cardContent
                                    )}
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Form + WhatsApp */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as any }}
                            className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-10"
                        >
                            <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-2 text-center">
                                {contact.formSectionTitle || 'أرسل لنا رسالة'}
                            </h2>
                            <p className="text-center text-gray-400 mb-8 text-sm">
                                {contact.formSectionSubtitle || 'سنرد عليك في أقرب وقت ممكن'}
                            </p>

                            <AnimatePresence>
                                {submitted && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-2xl p-4 mb-6 text-center font-medium shadow-md"
                                    >
                                        ✅ تم إرسال رسالتك بنجاح! سنتواصل معك في أقرب وقت.
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {['name', 'email'].map((field, i) => (
                                        <div key={i}>
                                            <label className="block text-sm font-bold text-gray-700 mb-1.5 capitalize">{field}</label>
                                            <input
                                                type={field === 'email' ? 'email' : 'text'}
                                                required
                                                value={(formData as any)[field]}
                                                onChange={(e) => setFormData(prev => ({ ...prev, [field]: e.target.value }))}
                                                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all duration-300 text-sm shadow-sm hover:shadow-md"
                                                placeholder={field === 'email' ? 'example@email.com' : 'اسمك الكامل'}
                                            />
                                        </div>
                                    ))}
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {['phone', 'subject'].map((field, i) => (
                                        <div key={i}>
                                            <label className="block text-sm font-bold text-gray-700 mb-1.5 capitalize">{field}</label>
                                            <input
                                                type="text"
                                                required
                                                value={(formData as any)[field]}
                                                onChange={(e) => setFormData(prev => ({ ...prev, [field]: e.target.value }))}
                                                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all duration-300 text-sm shadow-sm hover:shadow-md"
                                                placeholder={field === 'phone' ? '01xxxxxxxxx' : 'موضوع الرسالة'}
                                            />
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1.5">الرسالة</label>
                                    <textarea
                                        required
                                        rows={5}
                                        value={formData.message}
                                        onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all duration-300 resize-none text-sm shadow-sm hover:shadow-md"
                                        placeholder="اكتب رسالتك هنا..."
                                    />
                                </div>

                                <motion.button
                                    type="submit"
                                    disabled={isSubmitting}
                                    whileHover={{ scale: 1.02, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full py-4 bg-gradient-to-r from-[#1B2A4A] to-[#1a2542] text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70"
                                >
                                    {isSubmitting ? (
                                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <Send size={18} />
                                    )}
                                    {isSubmitting ? 'جاري الإرسال...' : 'إرسال الرسالة'}
                                </motion.button>
                            </form>

                            <div className="mt-10 pt-8 border-t border-gray-100 text-center">
                                <h3 className="font-bold text-gray-900 mb-2 text-lg">{contact.whatsAppCtaTitle || 'تواصل معنا مباشرة عبر واتساب'}</h3>
                                <p className="text-gray-400 text-sm mb-6">{contact.whatsAppCtaSubtitle || 'رد سريع على كافة استفساراتكم'}</p>
                                <motion.a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.05, y: -2, boxShadow: '0 8px 20px rgba(16, 185, 129,0.4)' }}
                                    whileTap={{ scale: 0.98 }}
                                    className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-black rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl"
                                >
                                    <MessageCircle size={24} />
                                    تحدث معنا الآن
                                </motion.a>
                                {contact.whatsAppCtaFeatures && <p className="mt-4 text-xs text-gray-400">{contact.whatsAppCtaFeatures}</p>}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </main>
    )
}
