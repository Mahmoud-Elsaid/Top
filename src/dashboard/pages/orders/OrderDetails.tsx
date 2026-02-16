import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
    ShoppingBag,
    ArrowRight,
    Phone,
    MapPin,
    User,
    Clock,
    ExternalLink,
    RefreshCcw,
    Trash2,
    Package,
    Hash,
    FileText,
} from 'lucide-react';
import { Button } from '@/dashboard/components/ui/button';
import { Badge } from '@/dashboard/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/dashboard/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/dashboard/components/ui/select';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/dashboard/components/ui/alert-dialog';
import { toast } from '@/dashboard/hooks/use-toast';
import { useQuery } from '@tanstack/react-query';
import { orderService } from '@/dashboard/services/orderService';
import { useUpdateOrderStatus, useCancelOrder } from '@/dashboard/hooks/queries/useOrders';
import {
    ORDER_STATUS_LABELS,
    ORDER_STATUS_COLORS,
} from '@/dashboard/types/order';

export function OrderDetails() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const orderId = Number(id);

    const [cancelDialogOpen, setCancelDialogOpen] = useState(false);

    const { data: order, isLoading, error } = useQuery({
        queryKey: ['dashboard-order', orderId],
        queryFn: () => orderService.getOrderById(orderId),
        enabled: !!orderId && !isNaN(orderId),
    });

    const updateStatusMutation = useUpdateOrderStatus();
    const cancelMutation = useCancelOrder();

    const handleStatusChange = async (newStatus: string) => {
        if (!order) return;
        try {
            await updateStatusMutation.mutateAsync({ id: order.id, status: Number(newStatus) });
            toast({
                title: 'تم التحديث',
                description: `تم تغيير حالة الطلب إلى ${ORDER_STATUS_LABELS[Number(newStatus)]}`,
            });
        } catch {
            toast({
                title: 'خطأ',
                description: 'فشل في تحديث حالة الطلب',
                variant: 'destructive',
            });
        }
    };

    const handleCancel = async () => {
        if (!order) return;
        try {
            await cancelMutation.mutateAsync(order.id);
            toast({
                title: 'تم الإلغاء',
                description: `تم إلغاء الطلب ${order.orderReference}`,
            });
            navigate('/dashboard/orders');
        } catch {
            toast({
                title: 'خطأ',
                description: 'فشل في إلغاء الطلب',
                variant: 'destructive',
            });
        }
        setCancelDialogOpen(false);
    };

    const formatDate = (dateStr: string) => {
        const d = new Date(dateStr);
        return d.toLocaleDateString('ar-EG', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const formatPrice = (price: number) => {
        return `${price.toLocaleString('ar-EG')} ج.م`;
    };

    // Loading
    if (isLoading) {
        return (
            <div className="flex items-center justify-center p-12">
                <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
            </div>
        );
    }

    // Error
    if (error || !order) {
        return (
            <div className="space-y-4 animate-fade-up">
                <div className="bg-destructive/15 text-destructive p-6 rounded-lg text-center">
                    <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p className="font-medium text-lg">لم يتم العثور على الطلب</p>
                    <p className="text-sm mt-1">{error ? (error as Error).message : 'الطلب غير موجود'}</p>
                    <Button variant="outline" className="mt-4" onClick={() => navigate('/dashboard/orders')}>
                        <ArrowRight className="w-4 h-4 me-2" />
                        العودة للطلبات
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fade-up">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => navigate('/dashboard/orders')}
                        className="shrink-0"
                    >
                        <ArrowRight className="w-5 h-5" />
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                            <ShoppingBag className="w-6 h-6 text-primary" />
                            طلب {order.orderReference}
                        </h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            تم الإنشاء في {formatDate(order.createdAt)}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    {order.whatsAppUrl && (
                        <Button variant="outline" asChild>
                            <a href={order.whatsAppUrl} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="w-4 h-4 me-2" />
                                واتساب العميل
                            </a>
                        </Button>
                    )}
                    {order.canBeModified && (
                        <Button
                            variant="destructive"
                            onClick={() => setCancelDialogOpen(true)}
                        >
                            <Trash2 className="w-4 h-4 me-2" />
                            إلغاء الطلب
                        </Button>
                    )}
                </div>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Right Column - Order Info (2 cols) */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Order Items */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Package className="w-5 h-5" />
                                المنتجات ({order.items.length})
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {order.items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center gap-4 p-3 bg-muted/50 rounded-xl hover:bg-muted/80 transition-colors"
                                    >
                                        {item.imageUrl ? (
                                            <img
                                                src={item.imageUrl}
                                                alt={item.productName}
                                                className="w-16 h-16 rounded-lg object-cover border"
                                            />
                                        ) : (
                                            <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center border">
                                                <Package className="w-6 h-6 text-muted-foreground" />
                                            </div>
                                        )}
                                        <div className="flex-1 min-w-0">
                                            <p className="font-semibold break-words">{item.productName}</p>
                                            <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                                                <span>الكمية: {item.quantity}</span>
                                                <span>×</span>
                                                <span>{formatPrice(item.unitPrice)}</span>
                                            </div>
                                            {(item.color || item.size) && (
                                                <div className="flex items-center gap-2 mt-1">
                                                    {item.color && (
                                                        <Badge variant="outline" className="text-xs">
                                                            {item.color}
                                                        </Badge>
                                                    )}
                                                    {item.size && (
                                                        <Badge variant="outline" className="text-xs">
                                                            {item.size}
                                                        </Badge>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                        <div className="text-left shrink-0">
                                            <p className="font-bold text-primary">{formatPrice(item.subtotal)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Total */}
                            <div className="mt-4 pt-4 border-t flex flex-row-reverse items-center justify-between">
                                <span className="text-lg font-bold">الإجمالي</span>
                                <span className="text-2xl font-black text-primary">
                                    {formatPrice(order.totalPrice)}
                                </span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Notes */}
                    {order.notes && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <FileText className="w-5 h-5" />
                                    ملاحظات
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground leading-relaxed">{order.notes}</p>
                            </CardContent>
                        </Card>
                    )}
                </div>

                {/* Left Column - Sidebar Info (1 col) */}
                <div className="space-y-6">
                    {/* Status Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <RefreshCcw className="w-5 h-5" />
                                حالة الطلب
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Badge
                                variant="outline"
                                className={`${ORDER_STATUS_COLORS[order.statusCode] || ''} text-sm px-3 py-1.5`}
                            >
                                {ORDER_STATUS_LABELS[order.statusCode] || order.status}
                            </Badge>

                            <div>
                                <label className="text-sm font-medium text-muted-foreground mb-2 block">
                                    تغيير الحالة
                                </label>
                                <Select
                                    value={order.statusCode.toString()}
                                    onValueChange={handleStatusChange}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {Object.entries(ORDER_STATUS_LABELS).map(([key, label]) => (
                                            <SelectItem key={key} value={key}>
                                                {label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Customer Info Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <User className="w-5 h-5" />
                                بيانات العميل
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                    <User className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="font-semibold">{order.customerName}</p>
                                    <p className="text-xs text-muted-foreground">اسم العميل</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                                    <Phone className="w-5 h-5 text-emerald-600" />
                                </div>
                                <div>
                                    <p className="font-semibold" dir="ltr">{order.customerPhone}</p>
                                    <p className="text-xs text-muted-foreground">رقم الهاتف</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
                                    <MapPin className="w-5 h-5 text-blue-600" />
                                </div>
                                <div>
                                    <p className="font-medium text-sm leading-relaxed">{order.customerAddress}</p>
                                    <p className="text-xs text-muted-foreground">العنوان</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Order Details Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Hash className="w-5 h-5" />
                                تفاصيل الطلب
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div className="flex flex-row-reverse items-center justify-between">
                                <span className="text-muted-foreground">الرقم المرجعي</span>
                                <span className="font-mono font-bold">{order.orderReference}</span>
                            </div>
                            <div className="flex flex-row-reverse items-center justify-between">
                                <span className="text-muted-foreground">تاريخ الإنشاء</span>
                                <span className="text-xs">{formatDate(order.createdAt)}</span>
                            </div>
                            {order.updatedAt && (
                                <div className="flex flex-row-reverse items-center justify-between">
                                    <span className="text-muted-foreground">آخر تحديث</span>
                                    <span className="text-xs">{formatDate(order.updatedAt)}</span>
                                </div>
                            )}
                            <div className="flex flex-row-reverse items-center justify-between">
                                <span className="text-muted-foreground">عدد المنتجات</span>
                                <span className="font-bold">{order.items.length}</span>
                            </div>
                            <div className="flex flex-row-reverse items-center justify-between pt-2 border-t">
                                <span className="font-bold">الإجمالي</span>
                                <span className="font-bold text-primary">{formatPrice(order.totalPrice)}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Cancel Confirmation Dialog */}
            <AlertDialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>إلغاء الطلب</AlertDialogTitle>
                        <AlertDialogDescription>
                            هل أنت متأكد من إلغاء الطلب{' '}
                            <span className="font-bold">{order.orderReference}</span>؟
                            <br />
                            هذا الإجراء لا يمكن التراجع عنه.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>تراجع</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleCancel}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                            إلغاء الطلب
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
