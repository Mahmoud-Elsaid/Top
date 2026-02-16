// components/home/HeroSection.tsx

import { motion } from 'framer-motion'
import WhatsAppButton from '@/components/shared/WhatsAppButton'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Pagination, Parallax } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'
import { PHONE_NUMBER } from '@/lib/constants'

// Import assets
import mainHero from '@/assets/main-hero.png'
import living from '@/assets/living.png'
import sleeping from '@/assets/Sleeping.png'

const slides = [
  {
    image: mainHero,
    title: 'TOP',
    accent: 'HOME',
    tagline: 'التميز في الحرفية',
    description: 'فن صناعة الأثاث الفاخر حيث يلتقي التصميم العصري بأعلى معايير الجودة'
  },
  {
    image: living,
    title: 'أناقة التصميم',
    accent: '',
    tagline: 'مجموعتنا الجديدة',
    description: 'حوّل غرفة معيشتك إلى مساحة مريحة وجميلة مع أحدث تصاميمنا'
  },
  {
    image: sleeping,
    title: 'راحة غرف',
    accent: 'النوم',
    tagline: 'جودة تدوم',
    description: 'نقدم لك الحلول المثالية لنوم عميق وتصميم متفرد يناسب ذوقك الرفيع'
  }
]

import { useFooterQuery } from '@/hooks/queries/useFooterQuery'

export default function HeroSection() {
  const { footer } = useFooterQuery()
  const dynamicPhone = footer?.contact?.whatsAppNumber || footer?.contact?.phone || PHONE_NUMBER

  const scrollToSection = () => {
    const section = document.getElementById('featured')
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="relative h-[100dvh] w-full overflow-hidden bg-[#faf9f6] dark:bg-[#1a1a1a]">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination, Parallax]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={1500}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        parallax={true}
        className="h-full w-full hero-swiper"
        dir="rtl"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index} className="relative h-full w-full overflow-hidden">
            {/* Background Image with Zoom and overlay */}
            <div className="absolute inset-0 z-0">
              <motion.div
                initial={{ scale: 1.15 }}
                animate={{ scale: 1 }}
                transition={{ duration: 8, ease: "easeOut" }}
                className="relative h-full w-full"
              >
                <img
                  src={slide.image}
                  alt={`${slide.title} ${slide.accent} - Top Home Furniture`}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Gradient Overlays for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent dark:from-black/80 dark:via-black/50 dark:to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent dark:from-black/90 dark:to-transparent" />
              </motion.div>
            </div>

            {/* Content Section */}
            <div className="relative z-20 h-full flex items-center justify-center pt-20">
              <div className="container mx-auto px-6 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="max-w-4xl mx-auto"
                >
                  {/* Tagline Badge */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4AF37]/10 dark:bg-[#D4AF37]/20 border border-[#D4AF37]/20 backdrop-blur-sm mb-8"
                  >
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    <span className="text-[#D4AF37] font-bold text-xs sm:text-sm uppercase tracking-widest">
                      {slide.tagline}
                    </span>
                  </motion.div>

                  {/* Main Heading */}
                  {index === 0 ? (
                    <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-8 leading-[1.1] text-[#1a1a1a] dark:text-white drop-shadow-sm">
                      {slide.title} <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#D4AF37] to-[#bfa145]">{slide.accent}</span>
                    </h1>
                  ) : (
                    <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-8 leading-[1.1] text-[#1a1a1a] dark:text-white drop-shadow-sm">
                      {slide.title} <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#D4AF37] to-[#bfa145]">{slide.accent}</span>
                    </h2>
                  )}

                  {/* Subtitle */}
                  <p className="text-lg sm:text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
                    {slide.description}
                  </p>

                  {/* CTA Actions */}
                  <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                    <WhatsAppButton
                      phoneNumber={dynamicPhone}
                      message={`مرحباً، أود الاستفسار عن ${slide.title}`}
                      size="lg"
                      className="w-full sm:w-auto min-w-[220px] bg-gradient-to-r from-[#D4AF37] to-[#b39536] hover:from-[#c4a233] hover:to-[#a38731] text-white shadow-xl shadow-[#D4AF37]/20 py-4 sm:py-5 rounded-full text-lg relative overflow-hidden group"
                    >
                      <span className="relative z-10">تواصل معنا الآن</span>
                      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    </WhatsAppButton>

                    <button
                      onClick={scrollToSection}
                      className="w-full sm:w-auto px-10 py-4 sm:py-5 rounded-full border border-gray-200 dark:border-gray-700 backdrop-blur-md bg-white/60 dark:bg-black/40 hover:bg-white dark:hover:bg-black/60 text-[#1a1a1a] dark:text-white transition-all duration-300 font-bold group flex items-center justify-center gap-2 shadow-sm hover:shadow-lg hover:-translate-y-1"
                    >
                      عرض المجموعة
                      <ArrowRight className="w-5 h-5 group-hover:-translate-x-1 rotate-180 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Modern Scroll Indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 cursor-pointer hidden sm:block animate-float"
        onClick={scrollToSection}
      >
        <div className="flex flex-col items-center gap-3 opacity-60 hover:opacity-100 transition-opacity">
          <div className="w-[1px] h-16 bg-gradient-to-b from-[#D4AF37] to-transparent" />
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#1a1a1a] dark:text-white">تصفح</span>
        </div>
      </div>
    </section>
  )
}