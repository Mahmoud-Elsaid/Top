import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, ChevronLeft, Newspaper } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import BlogArea from '@/components/blog/BlogArea'

export default function BlogPage() {
    return (
        <main className="min-h-screen bg-[#faf9f6]/95 pt-24 pb-24" dir="rtl">
            <Helmet>
                <title>المدونة | TOP HOME</title>
                <meta name="description" content="اكتشف أحدث اتجاهات الأثاث، نصائح التصميم الداخلي، وأخبار توب هوم الحصرية. مقالات متميزة تساعدك في اختيار أثاث منزلك." />
                <meta name="keywords" content="أثاث, مدونة أثاث, تصميم داخلي, ديكور, توب هوم, Top Home" />
                <link rel="canonical" href={`${window.location.origin}/blog`} />

                {/* Open Graph */}
                <meta property="og:title" content="المدونة | TOP HOME" />
                <meta property="og:description" content="اكتشف أحدث اتجاهات الأثاث، نصائح التصميم الداخلي، وأخبار توب هوم الحصرية." />
                <meta property="og:url" content={`${window.location.origin}/blog`} />
                <meta property="og:type" content="website" />
                <meta property="og:locale" content="ar_EG" />
                <meta property="og:site_name" content="TOP HOME" />

                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="المدونة | TOP HOME" />
                <meta name="twitter:description" content="اكتشف أحدث اتجاهات الأثاث، نصائح التصميم الداخلي، وأخبار توب هوم الحصرية." />
            </Helmet>

            {/* Hero Section / Breadcrumb */}
            <div className="relative py-16 overflow-hidden">
                {/* Floating decorative shapes */}
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-wood-brown/10 rounded-full blur-[120px] animate-floatSlow -z-0 opacity-60" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-wood-brown/5 rounded-full blur-[150px] animate-floatSlow -z-0 opacity-40" />

                <div className="container mx-auto px-6 relative z-10 text-right">
                    <div className="flex items-center gap-2 text-sm text-soft-gray mb-6">
                        <Link to="/" className="hover:text-wood-brown transition-colors">الرئيسية</Link>
                        <ChevronLeft size={14} />
                        <span className="text-charcoal font-semibold">المدونة</span>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-wood-brown/10 text-wood-brown rounded-full text-xs font-bold mb-6 border border-wood-brown/20"
                    >
                        <Newspaper className="w-3.5 h-3.5" />
                        <span>أحدث الأخبار والمقالات</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-black text-charcoal mb-6 leading-tight"
                    >
                        مدونة <span className="text-wood-brown">توب هوم</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-soft-gray text-lg md:text-xl max-w-2xl leading-relaxed font-medium mr-0 ml-auto"
                    >
                        اكتشف أحدث اتجاهات الأثاث، نصائح التصميم الداخلي، وأخبار توب هوم الحصرية.
                    </motion.p>
                </div>
            </div>

            {/* Content Area */}
            <div className="container mx-auto px-6">
                <BlogArea />
            </div>
        </main>
    )
}
