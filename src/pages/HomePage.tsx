import HeroSection from '@/components/home/HeroSection'
import BrandShowcase from '@/components/home/BrandShowcase'
import CategoriesSection from '@/components/home/CategoriesSection'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import WhyTopHome from '@/components/home/WhyTopHome'
import WhatsAppCTA from '@/components/home/WhatsAppCTA'
import HomeAbout from '@/components/home/HomeAbout'
import SEO from '@/components/shared/SEO'

export default function HomePage() {
    return (
        <>
            <SEO
                title="توب هوم للأثاث | أفضل غرف نوم وسفرة وانتريهات مودرن وكلاسيك"
                description="تسوق أفضل تشكيلة أثاث منزلي من مصنع توب هوم. غرف نوم، غرف سفرة، انتريهات وصالونات بأعلى جودة وأفضل الأسعار في مصر. صمم منزلك بأرقى الموبيليا."
                ogImage="https://top-home-web-kf7g.vercel.app/images/living.png"
            />
            <HeroSection />
            <BrandShowcase />
            <CategoriesSection />
            <FeaturedProducts />
            <WhyTopHome />
            <HomeAbout />
            <WhatsAppCTA />
        </>
    )
}
