import { useFooterQuery } from '@/hooks/queries/useFooterQuery';
import { Loader2 } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

export default function TermsPage() {
    const { footer, loading } = useFooterQuery();
    const policy = footer?.termsOfService;

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-wood-brown" />
            </div>
        );
    }

    // Fallback if no policy data is available
    if (!policy) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-3xl font-bold mb-4">الشروط والأحكام</h1>
                <p className="text-gray-600">عذراً، محتوى الشروط والأحكام غير متوفر حالياً.</p>
            </div>
        );
    }

    return (
        <>
            <Helmet>
                <title>{policy.title || 'الشروط والأحكام'} | TOP HOME</title>
                <meta name="description" content={policy.introduction?.slice(0, 160) || 'الشروط والأحكام الخاصة بمتجر TOP HOME'} />
            </Helmet>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-3xl md:text-5xl text-wood-brown mb-8 text-center">
                        {policy.title || 'الشروط والأحكام'}
                    </h1>

                    {policy.introduction && (
                        <div className="prose prose-lg prose-wood max-w-none mb-12 text-gray-600 leading-relaxed bg-gray-50 p-6 rounded-2xl border border-gray-100">
                            <p>{policy.introduction}</p>
                        </div>
                    )}

                    <div className="space-y-8">
                        {policy.sections?.map((section, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
                            >
                                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                                    <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-wood-brown/10 text-wood-brown text-sm font-black">
                                        {index + 1}
                                    </span>
                                    {section.title}
                                </h2>
                                <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                                    {section.content}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </>
    );
}
