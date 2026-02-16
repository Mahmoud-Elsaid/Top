import { PHONE_NUMBER } from '@/lib/constants';

const OrganizationSchema = () => {
    const schema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "TOP HOME - توب هوم للأثاث",
        "url": "https://top-home-web-kf7g.vercel.app/",
        "logo": "https://top-home-web-kf7g.vercel.app/vite.svg",
        "description": "مصنع توب هوم للأثاث والموبيليا - متخصصون في غرف النوم والسفرة والصالونات بجودة عالية وتصاميم عصرية.",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "المنطقة الصناعية",
            "addressLocality": "دمياط",
            "addressRegion": "دمياط",
            "postalCode": "34511",
            "addressCountry": "EG"
        },
        "contactPoint": {
            "@type": "ContactPoint",
            "telephone": PHONE_NUMBER,
            "contactType": "customer service",
            "availableLanguage": ["Arabic", "English"]
        },
        "sameAs": [
            "https://www.facebook.com/tophome",
            "https://www.instagram.com/tophome"
        ]
    };

    return (
        <script type="application/ld+json">
            {JSON.stringify(schema)}
        </script>
    );
};

export default OrganizationSchema;
