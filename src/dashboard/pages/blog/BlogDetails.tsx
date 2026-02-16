import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useBlog, useDeleteBlog, useDeleteComment } from '@/dashboard/hooks/queries/useBlogs';
import { useAllCategories } from '@/dashboard/hooks/queries/useCategories';
import { SeoPreview } from '@/dashboard/components/seo/SeoPreview';
// UI Imports
import { Button } from '@/dashboard/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/dashboard/components/ui/card';
import { Badge } from '@/dashboard/components/ui/badge';
import { Separator } from '@/dashboard/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/dashboard/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/dashboard/components/ui/avatar';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/dashboard/components/ui/alert-dialog';
// Icons
import {
    ArrowRight,
    Edit,
    Trash2,
    Calendar,
    User,
    MessageSquare,
    FileText,
    Globe,
    CheckCircle2,
    XCircle,
} from 'lucide-react';
import { toast } from '@/dashboard/hooks/use-toast';

export function BlogDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const blogId = Number(id);

    const { data: blog, isLoading } = useBlog(blogId, !!blogId);
    const deleteMutation = useDeleteBlog();
    const deleteCommentMutation = useDeleteComment();

    const [isDeleting, setIsDeleting] = useState(false);
    const [deletingCommentId, setDeletingCommentId] = useState<number | null>(null);

    // Categories for name lookup
    const { data: categories = [] } = useAllCategories();

    const getCategoryName = (categoryId?: number | string) => {
        if (!categoryId) return 'غير مصنف';
        const category = categories.find((c) => (c?.id?.toString() || '') === categoryId.toString());
        return category?.name || 'غير مصنف';
    };

    const categoryName = blog?.categoryName || getCategoryName(blog?.categoryId || (blog as any)?.CategoryId);

    const handleDelete = async () => {
        if (!blogId) return;
        try {
            setIsDeleting(true);
            await deleteMutation.mutateAsync(blogId);
            toast({
                title: 'تم الحذف',
                description: 'تم حذف المقال بنجاح',
            });
            navigate('/dashboard/blog');
        } catch (error) {
            toast({
                title: 'خطأ',
                description: 'فشل في حذف المقال',
                variant: 'destructive',
            });
        } finally {
            setIsDeleting(false);
        }
    };

    const handleDeleteComment = async (commentId: number) => {
        try {
            setDeletingCommentId(commentId);
            await deleteCommentMutation.mutateAsync(commentId);
            toast({
                title: 'تم الحذف',
                description: 'تم حذف التعليق بنجاح',
            });
        } catch (error) {
            toast({
                title: 'خطأ',
                description: 'فشل في حذف التعليق',
                variant: 'destructive',
            });
        } finally {
            setDeletingCommentId(null);
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
            </div>
        );
    }

    if (!blog) {
        return (
            <div className="flex flex-col items-center justify-center py-12 gap-4">
                <FileText className="w-16 h-16 text-muted-foreground" />
                <h2 className="text-2xl font-semibold">المقال غير موجود</h2>
                <Button onClick={() => navigate('/dashboard/blog')}>العودة للمقالات</Button>
            </div>
        );
    }

    const featuredImageUrl = blog.featuredImage
        ? (blog.featuredImage.startsWith('http') ? blog.featuredImage : `${import.meta.env.VITE_IMAGE_BASE_URL || 'https://tophomedev.runasp.net'}${blog.featuredImage}`)
        : '';

    return (
        <div className="space-y-6 animate-fade-up">
            {/* Header */}
            <div className="space-y-4">
                {/* Top row: Back button and action buttons */}
                <div className="flex items-start justify-between gap-4">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => navigate('/dashboard/blog')}
                        className="flex-shrink-0"
                    >
                        <ArrowRight className="w-5 h-5" />
                    </Button>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
                        <Button variant="outline" asChild className="w-full sm:w-auto">
                            <Link to={`/dashboard/blog/${blog.id}/edit`}>
                                <Edit className="w-4 h-4 me-2" />
                                تعديل
                            </Link>
                        </Button>

                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="destructive" className="w-full sm:w-auto">
                                    <Trash2 className="w-4 h-4 me-2" />
                                    حذف
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>هل أنت متأكد من حذف المقال؟</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        سيتم حذف المقال نهائياً ولا يمكن التراجع عن هذا الإجراء.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>إلغاء</AlertDialogCancel>
                                    <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                                        {isDeleting ? 'جاري الحذف...' : 'حذف'}
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                </div>

                {/* Blog title and info */}
                <div>
                    <h1 className="text-2xl font-bold">{blog.title}</h1>
                    <div className="flex items-center gap-2 text-muted-foreground mt-1 flex-wrap">
                        <Badge variant="outline" className="font-normal">
                            {categoryName}
                        </Badge>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-sm">
                            <User className="w-3 h-3" />
                            {blog.author}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-sm">
                            <Calendar className="w-3 h-3" />
                            {new Date(blog.createdDate).toLocaleDateString('ar-EG')}
                        </span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Featured Image */}
                    {featuredImageUrl && (
                        <div className="aspect-video rounded-xl overflow-hidden border bg-muted relative">
                            <img
                                src={featuredImageUrl}
                                alt={blog.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute top-4 end-4">
                                <Badge variant={blog.isPublished ? 'default' : 'secondary'}>
                                    {blog.isPublished ? 'منشور' : 'مسودة'}
                                </Badge>
                            </div>
                        </div>
                    )}

                    <Tabs defaultValue="content" className="w-full">
                        <TabsList dir="rtl" className="w-full h-auto p-1 bg-muted/50 rounded-lg grid grid-cols-2 sm:flex sm:justify-start gap-2">
                            <TabsTrigger value="content" className="whitespace-nowrap">المحتوى</TabsTrigger>
                            <TabsTrigger value="details" className="whitespace-nowrap">التفاصيل</TabsTrigger>
                            <TabsTrigger value="comments" className="whitespace-nowrap">
                                التعليقات ({blog.comments?.length || (blog as any)?.commentsCount || (blog as any)?.CommentsCount || (blog as any)?.commentCount || (blog as any)?.CommentCount || 0})
                            </TabsTrigger>
                            <TabsTrigger value="seo" className="whitespace-nowrap">SEO</TabsTrigger>
                        </TabsList>

                        <TabsContent value="content" className="mt-6">
                            <Card>
                                <CardContent className="p-6">
                                    <div className="prose prose-lg dark:prose-invert max-w-none whitespace-pre-wrap leading-relaxed">
                                        {blog.content}
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="details" className="mt-6 space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>وصف قصير</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {blog.shortDescription}
                                    </p>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* Comments Tab */}
                        <TabsContent value="comments" className="mt-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <MessageSquare className="w-5 h-5" />
                                        التعليقات ({blog.comments?.length || 0})
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    {blog.comments && blog.comments.length > 0 ? (
                                        <div className="space-y-4">
                                            {blog.comments.map((comment, index) => (
                                                <div
                                                    key={comment.id ?? index}
                                                    className="flex items-start gap-4 p-4 rounded-lg border bg-muted/20 hover:bg-muted/40 transition-colors"
                                                >
                                                    <Avatar className="h-10 w-10 flex-shrink-0">
                                                        <AvatarFallback className="bg-primary/10 text-primary font-bold">
                                                            {comment.authorName?.charAt(0)?.toUpperCase() || '؟'}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center justify-between gap-2 mb-1">
                                                            <h4 className="font-semibold text-sm">{comment.authorName}</h4>
                                                            <span className="text-xs text-muted-foreground flex-shrink-0">
                                                                {comment.createdDate
                                                                    ? new Date(comment.createdDate).toLocaleDateString('ar-EG', {
                                                                        year: 'numeric',
                                                                        month: 'short',
                                                                        day: 'numeric',
                                                                        hour: '2-digit',
                                                                        minute: '2-digit',
                                                                    })
                                                                    : ''}
                                                            </span>
                                                        </div>
                                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                                            {comment.comment}
                                                        </p>
                                                    </div>
                                                    <AlertDialog>
                                                        <AlertDialogTrigger asChild>
                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                className="flex-shrink-0 text-muted-foreground hover:text-destructive"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </Button>
                                                        </AlertDialogTrigger>
                                                        <AlertDialogContent>
                                                            <AlertDialogHeader>
                                                                <AlertDialogTitle>حذف التعليق</AlertDialogTitle>
                                                                <AlertDialogDescription>
                                                                    هل أنت متأكد من حذف هذا التعليق؟ لا يمكن التراجع عن هذا الإجراء.
                                                                </AlertDialogDescription>
                                                            </AlertDialogHeader>
                                                            <AlertDialogFooter>
                                                                <AlertDialogCancel>إلغاء</AlertDialogCancel>
                                                                <AlertDialogAction
                                                                    onClick={() => comment.id && handleDeleteComment(comment.id)}
                                                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                                                >
                                                                    {deletingCommentId === comment.id ? 'جاري الحذف...' : 'حذف'}
                                                                </AlertDialogAction>
                                                            </AlertDialogFooter>
                                                        </AlertDialogContent>
                                                    </AlertDialog>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-12">
                                            <MessageSquare className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                                            <p className="text-muted-foreground text-sm">لا توجد تعليقات على هذا المقال</p>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="seo" className="mt-6 space-y-6">
                            <Card>
                                <CardContent className="p-6">
                                    <SeoPreview
                                        title={blog.seo?.title || blog.title}
                                        description={blog.seo?.metaDescription || blog.shortDescription}
                                        slug={blog.slug}
                                        imageUrl={featuredImageUrl}
                                        categoryName={categoryName}
                                        mainKeyword={blog.seo?.metaTags?.[0]}
                                        urlPrefix="blog"
                                        readOnly={true}
                                    />

                                    <div className="mt-6 grid gap-4 p-4 border rounded-xl bg-muted/20">
                                        <div className="space-y-2">
                                            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">الكلمات المفتاحية</div>
                                            <div className="flex flex-wrap gap-2">
                                                {blog.seo?.metaTags && blog.seo.metaTags.length > 0 ? (
                                                    blog.seo.metaTags.map((keyword: string, i: number) => (
                                                        <Badge key={i} variant="secondary" className="font-normal">
                                                            {keyword.trim()}
                                                        </Badge>
                                                    ))
                                                ) : (
                                                    <span className="text-sm text-muted-foreground italic">لا توجد كلمات مفتاحية</span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">الرابط الأساسي (Canonical)</div>
                                            <code className="block p-2 bg-muted rounded text-xs font-mono break-all" dir="ltr">
                                                {blog.seo?.canonicalUrl || 'غير محدد'}
                                            </code>
                                        </div>
                                        <div className="space-y-2">
                                            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">حالة الفهرسة (Indexing)</div>
                                            <div className="flex items-center gap-2">
                                                {blog.seo?.index !== false ? (
                                                    <>
                                                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                                                        <span className="text-sm font-medium text-green-600">مسموح بالفهرسة (Index)</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <XCircle className="w-4 h-4 text-red-500" />
                                                        <span className="text-sm font-medium text-red-600">غير مسموح بالفهرسة (NoIndex)</span>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>معلومات النشر</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex flex-row-reverse justify-between items-center py-2 border-b">
                                <span className="text-muted-foreground">الحالة</span>
                                <Badge variant={blog.isPublished ? 'default' : 'secondary'}>
                                    {blog.isPublished ? 'منشور' : 'مسودة'}
                                </Badge>
                            </div>
                            <div className="flex flex-row-reverse justify-between items-center py-2 border-b">
                                <span className="text-muted-foreground">تاريخ الإنشاء</span>
                                <span className="font-medium" dir="ltr">{new Date(blog.createdDate).toLocaleDateString('ar-EG')}</span>
                            </div>
                            <div className="flex flex-row-reverse justify-between items-center py-2 border-b">
                                <span className="text-muted-foreground">الكاتب</span>
                                <span className="font-medium">{blog.author}</span>
                            </div>
                            <div className="flex flex-row-reverse justify-between items-center py-2">
                                <span className="text-muted-foreground">الفئة</span>
                                <Badge variant="outline">{categoryName}</Badge>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
