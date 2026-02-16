import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import BlogDetailsArea from '@/components/blog/BlogDetailsArea'
import type { BlogDetail, BlogListItem } from '@/types/blog'
import { blogService, getFullBlogImageUrl } from '@/services/blog.service'
import SEO from '@/components/shared/SEO'
import BreadcrumbSchema from '@/components/shared/BreadcrumbSchema'

export default function BlogDetailPage() {
    const { slug } = useParams<{ slug: string }>()
    const [blog, setBlog] = useState<BlogDetail | null>(null)
    const [relatedPosts, setRelatedPosts] = useState<BlogListItem[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchBlogData = async () => {
        if (!slug) return

        try {
            setLoading(true)
            // 1. Fetch Blog by Slug
            const blogData = await blogService.getBlogBySlug(slug)

            if (!blogData) {
                setError('المقال غير موجود')
            } else {
                setBlog(blogData)
                blogService.incrementViewCount(blogData.id)

                // 2. Fetch Related Posts by Category (if available)
                if (blogData.categoryId) {
                    const allCategoryBlogs = await blogService.getBlogsByCategory(blogData.categoryId)
                    setRelatedPosts(
                        allCategoryBlogs
                            .filter(b => String(b.id) !== String(blogData.id))
                            .slice(0, 3)
                    )
                } else {
                    // Fallback: Recent Posts
                    const allBlogs = await blogService.getPublishedBlogs()
                    setRelatedPosts(
                        allBlogs
                            .filter(b => String(b.id) !== String(blogData.id))
                            .slice(0, 3)
                    )
                }
            }
            setLoading(false)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'فشل في تحميل المقال')
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchBlogData()
    }, [slug])

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="text-center">
                    <div className="w-10 h-10 border-3 border-gray-200 border-t-green-500 rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-gray-500 font-medium">جاري تحميل المقال...</p>
                </div>
            </div>
        )
    }

    if (error || !blog) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-5 text-2xl">
                        😔
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">
                        {error || 'المقال غير موجود'}
                    </h2>
                    <p className="text-gray-500 mb-6">عذراً، لم نتمكن من العثور على هذا المقال</p>
                    <Link
                        to="/blog"
                        className="inline-block px-7 py-2.5 bg-green-500 text-white rounded-full font-semibold text-sm hover:bg-green-600 transition-colors"
                    >
                        العودة للمدونة
                    </Link>
                </div>
            </div>
        )
    }

    // SEO Data - Dynamic from Dashboard with Fallbacks
    const seoTitle = blog.seo?.title || `${blog.title} | مدونة توب هوم`;
    const seoDescription = blog.seo?.metaDescription || blog.shortDescription?.substring(0, 160);
    const seoImage = blog.seo?.mainImage || getFullBlogImageUrl(blog.featuredImage);
    const seoUrl = blog.seo?.canonicalUrl || blog.seo?.fullUrl || `https://top-home-web-kf7g.vercel.app/blog/${blog.slug}`;
    const seoKeywords = blog.seo?.metaTags?.join(', ') || `${blog.title}, أثاث, مدونة, توب هوم`;

    return (
        <>
            <SEO
                title={seoTitle}
                description={seoDescription}
                ogImage={seoImage}
                canonical={seoUrl}
                keywords={seoKeywords}
                ogType="article"
                index={blog.seo?.index}
            />
            <BreadcrumbSchema
                items={[
                    { name: 'الرئيسية', item: '/' },
                    { name: 'المدونة', item: '/blog' },
                    { name: blog.title, item: `/blog/${blog.slug}` }
                ]}
            />
            <script type="application/ld+json">
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "BlogPosting",
                    "headline": blog.title,
                    "image": [seoImage],
                    "datePublished": blog.createdDate,
                    "author": [{
                        "@type": "Person",
                        "name": blog.author || "TOP HOME Team"
                    }],
                    "description": blog.shortDescription,
                    "publisher": {
                        "@type": "Organization",
                        "name": "TOP HOME",
                        "logo": {
                            "@type": "ImageObject",
                            "url": "https://top-home-web-kf7g.vercel.app/vite.svg"
                        }
                    }
                })}
            </script>

            <main className="min-h-screen bg-[#faf9f6]/95 pt-24 pb-24" dir="rtl">
                <BlogDetailsArea
                    blog={blog}
                    relatedPosts={relatedPosts}
                    onCommentAdded={fetchBlogData}
                />
            </main>
        </>
    )
}
