import { Helmet } from 'react-helmet-async';

interface SEOProps {
    title?: string;
    description?: string;
    canonical?: string;
    ogType?: string;
    ogImage?: string;
    twitterCard?: string;
    keywords?: string;
    lang?: string;
    index?: boolean;
}

const SEO = ({
    title = "TOP HOME - أثاث منزلي عصري بجودة عالية | مصنع توب هوم للموبيليا",
    description = "اكتشف أحدث تشكيلات الأثاث المنزلي من TOP HOME. غرف نوم، سفرة، انتريهات وصالونات بتصاميم عصرية خامات ممتازة وأسعار تنافسية. توب هوم - جودة تدوم.",
    canonical = "https://top-home-web-kf7g.vercel.app/",
    ogType = "website",
    ogImage = "https://top-home-web-kf7g.vercel.app/images/og-image.jpg",
    twitterCard = "summary_large_image",
    keywords = "أثاث, موبيليا, غرف نوم, غرف سفرة, انتريهات, صالونات, Top Home, توب هوم, أثاث مودرن, أثاث كلاسيك, موبيليا دمياط",
    lang = "ar",
    index = true
}: SEOProps) => {
    const siteName = "TOP HOME";
    const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;

    return (
        <Helmet>
            {/* Standard Metadata */}
            <html lang={lang} />
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />
            <link rel="canonical" href={canonical} />
            <meta name="robots" content={`${index ? 'index' : 'noindex'}, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1`} />

            {/* Open Graph Tags */}
            <meta property="og:type" content={ogType} />
            <meta property="og:url" content={canonical} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={ogImage} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:site_name" content={siteName} />
            <meta property="og:locale" content={lang === "ar" ? "ar_EG" : "en_US"} />

            {/* Twitter Card Tags */}
            <meta name="twitter:card" content={twitterCard} />
            <meta name="twitter:url" content={canonical} />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImage} />

            {/* Mobile Meta Tags */}
            <meta name="theme-color" content="#D4AF37" />
            <meta name="apple-mobile-web-app-capable" content="yes" />
            <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        </Helmet>
    );
};

export default SEO;
