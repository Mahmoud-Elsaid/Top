// components/home/BrandShowcase.tsx

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';

const brands = [
    '✦ تصميمات عالمية',
    '✦ جودة مصرية',
    '✦ أخشاب طبيعية',
    '✦ ضمان حقيقي',
    '✦ توصيل منزلي',
    '✦ تركيب محترف',
    '✦ أفضل سعر',
];

export default function BrandShowcase() {
    return (
        <div className="py-10 bg-gray-50 border-y border-gray-100 overflow-hidden relative">
            {/* Subtle gradient edges */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none" />

            <Swiper
                modules={[Autoplay, FreeMode]}
                slidesPerView={2}
                spaceBetween={50}
                loop={true}
                freeMode={true}
                speed={5000}
                autoplay={{
                    delay: 0,
                    disableOnInteraction: false,
                }}
                breakpoints={{
                    640: { slidesPerView: 3 },
                    1024: { slidesPerView: 5 },
                    1280: { slidesPerView: 6 },
                }}
                className="brand-swiper"
            >
                {brands.concat(brands).map((brand, i) => (
                    <SwiperSlide key={i} className="flex items-center justify-center">
                        <span className="text-xl md:text-2xl font-black bg-gradient-to-r from-gray-300 to-gray-200 bg-clip-text text-transparent hover:from-[#D4AF37] hover:to-[#c9a133] transition-all duration-500 cursor-default whitespace-nowrap select-none">
                            {brand}
                        </span>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
