import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { SeoPreview } from '@/dashboard/components/seo/SeoPreview';
import { useBlog, useCreateBlog, useUpdateBlog } from '@/dashboard/hooks/queries/useBlogs';
import { useAllCategories } from '@/dashboard/hooks/queries/useCategories';
import { ArrowRight, Upload, X, Eye } from 'lucide-react';
import { Button } from '@/dashboard/components/ui/button';
import { Input } from '@/dashboard/components/ui/input';
import { Label } from '@/dashboard/components/ui/label';
import { Textarea } from '@/dashboard/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/dashboard/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/dashboard/components/ui/card';
import { Switch } from '@/dashboard/components/ui/switch';
import { toast } from '@/dashboard/hooks/use-toast';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/dashboard/components/ui/dialog";
import { Checkbox } from '@/dashboard/components/ui/checkbox';
import { Progress } from '@/dashboard/components/ui/progress';
import type { BlogFormData } from '@/dashboard/types/blog';

export function BlogForm() {
    const { id } = useParams();
    const navigate = useNavigate();

    // Queries
    const { data: blog, isLoading: isBlogLoading } = useBlog(Number(id), !!id);
    const { data: categories = [] } = useAllCategories();

    // Mutations
    const createMutation = useCreateBlog();
    const updateMutation = useUpdateBlog();

    const [isLoading, setIsLoading] = useState(false);
    const [showSeoPreview, setShowSeoPreview] = useState(false);
    const [imagePreview, setImagePreview] = useState<string>('');
    const [formData, setFormData] = useState<BlogFormData>({
        title: '',
        slug: '',
        content: '',
        shortDescription: '',
        author: '',
        categoryId: undefined,
        isPublished: false,
        featuredImage: undefined,
        seoTitle: '',
        seoDescription: '',
        metaKeywords: '',
        canonicalUrl: '',
        isIndexed: true,
    });

    const calculateSeoScore = () => {
        let score = 0;
        const title = formData.seoTitle || formData.title;
        const desc = formData.seoDescription || formData.shortDescription;

        if (title?.length > 0 && title?.length <= 60) score += 25;
        if (desc?.length >= 120 && desc?.length <= 160) score += 25;
        if (formData.metaKeywords) score += 15;
        if (formData.slug && /^[a-z0-9-]+$/.test(formData.slug)) score += 25;
        if (formData.featuredImage) score += 10;

        return Math.min(100, score);
    };

    const seoScore = calculateSeoScore();
    const seoScoreColor = seoScore < 50 ? 'text-red-500' : seoScore < 80 ? 'text-yellow-500' : 'text-green-500';
    const seoProgressColor = seoScore < 50 ? 'bg-red-500' : seoScore < 80 ? 'bg-yellow-500' : 'bg-green-500';

    // Populate form data when blog loads
    useEffect(() => {
        if (blog) {
            setFormData({
                title: blog.title,
                slug: blog.slug,
                content: blog.content,
                shortDescription: blog.shortDescription,
                author: blog.author,
                categoryId: blog.categoryId,
                isPublished: blog.isPublished,
                seoTitle: blog.seo?.title || '',
                seoDescription: blog.seo?.metaDescription || '',
                metaKeywords: blog.seo?.metaTags?.join(', ') || '',
                canonicalUrl: blog.seo?.canonicalUrl || '',
                isIndexed: blog.seo?.index ?? true,
            });
            if (blog.featuredImage) {
                // Determine if it's a full URL or relative path
                const imageUrl = blog.featuredImage.startsWith('http')
                    ? blog.featuredImage
                    : `${import.meta.env.VITE_IMAGE_BASE_URL || 'https://tophomedev.runasp.net'}${blog.featuredImage}`;
                setImagePreview(imageUrl);
            }
        }
    }, [blog]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                toast({
                    title: 'خطأ',
                    description: 'يرجى اختيار ملف صورة',
                    variant: 'destructive',
                });
                return;
            }

            // Validate file size (5MB)
            if (file.size > 5 * 1024 * 1024) {
                toast({
                    title: 'خطأ',
                    description: 'حجم الصورة يجب أن لا يتجاوز 5 ميجابايت',
                    variant: 'destructive',
                });
                return;
            }

            setFormData({ ...formData, featuredImage: file });

            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setFormData({ ...formData, featuredImage: undefined });
        setImagePreview('');
    };

    const generateSlug = (title: string) => {
        return title
            .toLowerCase()
            .replace(/[^\w\u0621-\u064A\s-]/g, '') // Allow Arabic characters
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim();
    };

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const title = e.target.value;
        const newSlug = formData.seoTitle ? formData.slug : generateSlug(title);

        setFormData({
            ...formData,
            title,
            slug: newSlug,
        });
    };

    const handleSeoTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const seoTitle = e.target.value;
        const newSlug = seoTitle ? generateSlug(seoTitle) : generateSlug(formData.title);

        setFormData({
            ...formData,
            seoTitle,
            slug: newSlug,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        if (!formData.title.trim()) {
            toast({
                title: 'خطأ',
                description: 'يرجى إدخال عنوان المقال',
                variant: 'destructive',
            });
            return;
        }

        if (!formData.slug.trim()) {
            toast({
                title: 'خطأ',
                description: 'يرجى إدخال الرابط المختصر',
                variant: 'destructive',
            });
            return;
        }

        if (!formData.content.trim()) {
            toast({
                title: 'خطأ',
                description: 'يرجى إدخال محتوى المقال',
                variant: 'destructive',
            });
            return;
        }

        if (!formData.shortDescription.trim()) {
            toast({
                title: 'خطأ',
                description: 'يرجى إدخال الوصف المختصر',
                variant: 'destructive',
            });
            return;
        }

        if (!formData.author.trim()) {
            toast({
                title: 'خطأ',
                description: 'يرجى إدخال اسم الكاتب',
                variant: 'destructive',
            });
            return;
        }

        try {
            setIsLoading(true);

            if (id) {
                await updateMutation.mutateAsync({ id: parseInt(id), data: formData });
                toast({
                    title: 'تم التحديث',
                    description: 'تم تحديث المقال بنجاح',
                });
            } else {
                await createMutation.mutateAsync(formData);
                toast({
                    title: 'تم الإنشاء',
                    description: 'تم إنشاء المقال بنجاح',
                });
            }

            navigate('/dashboard/blog');
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            toast({
                title: 'خطأ',
                description: error.response?.data?.message || 'فشل في حفظ المقال',
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    if (id && isBlogLoading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                    <p className="mt-4 text-muted-foreground">جاري تحميل بيانات المقال...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard/blog')} className="shrink-0">
                        <ArrowRight className="w-5 h-5" />
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold">
                            {id ? 'تعديل المقال' : 'إضافة مقال جديد'}
                        </h1>
                        <p className="text-muted-foreground text-sm">
                            {id ? 'تحديث بيانات المقال' : 'إنشاء مقال جديد في المدونة'}
                        </p>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>معلومات المقال</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="title">العنوان *</Label>
                                    <Input
                                        id="title"
                                        value={formData.title}
                                        onChange={handleTitleChange}
                                        placeholder="أدخل عنوان المقال"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="slug">الرابط المختصر (Slug) *</Label>
                                    <Input
                                        id="slug"
                                        value={formData.slug}
                                        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                        placeholder="article-slug"
                                        required
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        سيتم استخدامه في رابط المقال
                                    </p>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="shortDescription">الوصف المختصر *</Label>
                                    <Textarea
                                        id="shortDescription"
                                        value={formData.shortDescription}
                                        onChange={(e) =>
                                            setFormData({ ...formData, shortDescription: e.target.value })
                                        }
                                        placeholder="وصف مختصر للمقال"
                                        rows={3}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="content">المحتوى *</Label>
                                    <Textarea
                                        id="content"
                                        value={formData.content}
                                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                        placeholder="محتوى المقال الكامل"
                                        rows={15}
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="author">الكاتب *</Label>
                                    <Input
                                        id="author"
                                        value={formData.author}
                                        onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                                        placeholder="اسم الكاتب"
                                        required
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="flex items-center gap-2">
                                    <Eye className="w-5 h-5 text-primary" />
                                    تحسين محركات البحث (SEO)
                                </CardTitle>
                                <Button type="button" variant="outline" size="sm" onClick={() => setShowSeoPreview(true)}>
                                    معاينة وتعديل SEO
                                </Button>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="bg-muted/50 p-4 rounded-lg flex flex-row-reverse items-center justify-between">
                                    <div className="space-y-1">
                                        <div className="text-sm font-medium">نتيجة التحسين (SEO Score)</div>
                                        <div className={`text-2xl font-bold ${seoScoreColor}`}>
                                            {seoScore}%
                                        </div>
                                    </div>
                                    <Progress value={seoScore} className="w-32 h-2" indicatorClassName={seoProgressColor} />
                                </div>

                                <div className="space-y-4 pt-4 border-t">
                                    <h4 className="text-sm font-medium">إعدادات متقدمة</h4>

                                    <div className="space-y-2">
                                        <Label htmlFor="seoTitle">عنوان الصفحة (SEO Title)</Label>
                                        <Input
                                            id="seoTitle"
                                            value={formData.seoTitle}
                                            onChange={handleSeoTitleChange}
                                            placeholder="عنوان مخصص لنتائج البحث"
                                        />
                                        <p className="text-xs text-muted-foreground">
                                            يفضل أن يكون بين 30-60 حرفاً. سيتم استخدام عنوان المقال تلقائياً إذا ترك فارغاً.
                                        </p>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="seoDescription">وصف الصفحة (SEO Description)</Label>
                                        <Textarea
                                            id="seoDescription"
                                            value={formData.seoDescription}
                                            onChange={(e) => setFormData({ ...formData, seoDescription: e.target.value })}
                                            placeholder="وصف مخصص لنتائج البحث"
                                            rows={3}
                                        />
                                        <p className="text-xs text-muted-foreground">
                                            يفضل أن يكون بين 120-160 حرفاً. سيتم استخدام الوصف المختصر تلقائياً إذا ترك فارغاً.
                                        </p>
                                    </div>

                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="metaKeywords">الكلمات المفتاحية (Keywords)</Label>
                                            <Input
                                                id="metaKeywords"
                                                value={formData.metaKeywords}
                                                onChange={(e) => setFormData({ ...formData, metaKeywords: e.target.value })}
                                                placeholder="كلمات مفتاحية مفصول بينها بفاصلة"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="seoSlug">الرابط المخصص (Slug)</Label>
                                            <Input
                                                id="seoSlug"
                                                value={formData.slug}
                                                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                                placeholder="article-slug"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="canonicalUrl">الرابط الأساسي (Canonical URL)</Label>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                className="h-6 text-xs text-primary hover:text-primary/90"
                                                onClick={() => {
                                                    const origin = window.location.origin;
                                                    const url = `${origin}/blog/${formData.slug}`;
                                                    setFormData({ ...formData, canonicalUrl: url });
                                                }}
                                            >
                                                توليد تلقائي
                                            </Button>
                                        </div>
                                        <Input
                                            id="canonicalUrl"
                                            value={formData.canonicalUrl}
                                            onChange={(e) => setFormData({ ...formData, canonicalUrl: e.target.value })}
                                            placeholder="https://example.com/blog/article"
                                            dir="ltr"
                                        />
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <Checkbox
                                            id="isIndexed"
                                            checked={formData.isIndexed}
                                            onCheckedChange={(checked) => setFormData({ ...formData, isIndexed: checked as boolean })}
                                        />
                                        <Label htmlFor="isIndexed" className="cursor-pointer">
                                            السماح لمحركات البحث بفهرسة هذه الصفحة (Index)
                                        </Label>
                                    </div>
                                </div>

                                <Dialog open={showSeoPreview} onOpenChange={setShowSeoPreview}>
                                    <DialogContent className="max-w-3xl">
                                        <DialogHeader>
                                            <DialogTitle>معاينة SEO للمقال</DialogTitle>
                                        </DialogHeader>
                                        <SeoPreview
                                            title={formData.seoTitle || formData.title}
                                            description={formData.seoDescription || formData.shortDescription}
                                            slug={formData.slug}
                                            imageUrl={imagePreview}
                                            categoryName={categories.find(c => Number(c?.id) === formData.categoryId)?.name}
                                            mainKeyword={formData.metaKeywords?.split(',')[0]}
                                            urlPrefix="blog"
                                            onChange={(field, value) => {
                                                if (field === 'seoTitle') {
                                                    const newSlug = value ? generateSlug(value) : generateSlug(formData.title);
                                                    setFormData({ ...formData, seoTitle: value, slug: newSlug });
                                                }
                                                if (field === 'seoDescription') setFormData({ ...formData, seoDescription: value });
                                                if (field === 'slug') setFormData({ ...formData, slug: value });
                                            }}
                                            readOnly={false}
                                        />
                                    </DialogContent>
                                </Dialog>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>النشر</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex flex-row-reverse items-center justify-between">
                                    <Label htmlFor="isPublished">نشر المقال</Label>
                                    <Switch
                                        id="isPublished"
                                        checked={formData.isPublished}
                                        onCheckedChange={(checked) =>
                                            setFormData({ ...formData, isPublished: checked })
                                        }
                                    />
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    {formData.isPublished
                                        ? 'المقال سيكون مرئياً للجميع'
                                        : 'المقال سيبقى كمسودة'}
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>الفئة</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Select
                                    value={(formData.categoryId?.toString() || '') || 'none'}
                                    onValueChange={(value) =>
                                        setFormData({
                                            ...formData,
                                            categoryId: value === 'none' ? undefined : parseInt(value),
                                        })
                                    }
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="اختر الفئة" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="none">بدون فئة</SelectItem>
                                        {categories.map((category) => (
                                            <SelectItem key={category?.id} value={(category?.id?.toString() || '')}>
                                                {category.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>الصورة المميزة</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {imagePreview ? (
                                    <div className="relative">
                                        <img
                                            src={imagePreview}
                                            alt="Preview"
                                            className="w-full rounded-lg object-cover aspect-video"
                                        />
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            size="icon"
                                            className="absolute top-2 end-2"
                                            onClick={removeImage}
                                        >
                                            <X className="w-4 h-4" />
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="border-2 border-dashed rounded-lg p-6 text-center">
                                        <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                                        <p className="text-sm text-muted-foreground mb-2">
                                            اسحب الصورة هنا أو انقر للاختيار
                                        </p>
                                        <Input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            className="cursor-pointer"
                                        />
                                    </div>
                                )}
                                <p className="text-xs text-muted-foreground">
                                    الحد الأقصى: 5 ميجابايت. الصيغ المدعومة: JPG, PNG, GIF, WebP
                                </p>
                            </CardContent>
                        </Card>


                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-end gap-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => navigate('/dashboard/blog')}
                        disabled={isLoading}
                        className="w-full sm:w-auto"
                    >
                        إلغاء
                    </Button>
                    <Button type="submit" disabled={isLoading} className="w-full sm:w-auto gradient-primary">
                        {isLoading ? 'جاري الحفظ...' : id ? 'تحديث المقال' : 'إنشاء المقال'}
                    </Button>
                </div>
            </form >
        </div >
    );
}
