// components/home/WhyTopHome.tsx

import { trustPoints } from '@/lib/constants'
import { motion, type Variants } from 'framer-motion'
import { ShieldCheck, Truck, Award, Palette, type LucideIcon } from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Quality: Award,
  Design: Palette,
  Delivery: Truck,
  Warranty: ShieldCheck,
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      delay: i * 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

export default function WhyTopHome() {
  return (
    <section className="py-16 md:py-24 lg:py-28 bg-gradient-to-b from-white to-off-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-20 -right-32 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 -left-32 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-12 md:mb-20 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-xs font-bold mb-6 border border-[#D4AF37]/20"
          >
            <Award className="w-3.5 h-3.5" />
            <span>لماذا نحن الأفضل</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-5 text-3xl md:text-5xl lg:text-6xl font-black text-[#1a1a1a] leading-tight tracking-tight"
          >
            لماذا تختار <span className="text-[#D4AF37]">TOP HOME</span>؟
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-600 text-base md:text-lg leading-relaxed"
          >
            مجموعة من الأسباب التي تجعل أثاثنا الاختيار الأفضل لمنزلك
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((point, index) => {
            const Icon = iconMap[point.icon as string] || Award

            return (
              <motion.article
                key={point.title}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative"
              >
                <div className="relative rounded-2xl bg-white p-6 md:p-8 text-center 
                              border border-gray-100 hover:border-[#D4AF37]/30
                              shadow-[0_2px_10px_rgba(0,0,0,0.04)]
                              hover:shadow-[0_20px_40px_rgba(0,0,0,0.06),0_8px_16px_rgba(212,175,55,0.08)]
                              transition-all duration-500">

                  {/* Icon Container */}
                  <div className="mb-6 flex justify-center">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      className="flex h-16 w-16 items-center justify-center rounded-2xl 
                               bg-gradient-to-br from-[#D4AF37]/10 to-[#D4AF37]/5 text-[#D4AF37]
                               group-hover:bg-gradient-to-br group-hover:from-[#D4AF37] group-hover:to-[#c9a133]
                               group-hover:text-white group-hover:shadow-lg group-hover:shadow-[#D4AF37]/25
                               transition-all duration-500"
                    >
                      <Icon className="h-7 w-7" strokeWidth={2} />
                    </motion.div>
                  </div>

                  {/* Title */}
                  <h3 className="mb-3 text-xl font-bold text-[#1a1a1a] 
                               group-hover:text-[#D4AF37] transition-colors duration-300">
                    {point.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {point.description}
                  </p>
                </div>

                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent 
                              group-hover:border-[#D4AF37]/15 transition-all duration-500 
                              pointer-events-none" />
              </motion.article>
            )
          })}
        </div>


      </div>
    </section>
  )
}