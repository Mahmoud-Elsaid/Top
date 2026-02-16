import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ShoppingBag,
    Search,
    MoreHorizontal,
    Trash2,
    Phone,
    ChevronLeft,
    ChevronRight,
    ExternalLink,
    Eye,
    RefreshCcw,
    Clock,
    User,
} from 'lucide-react';
import { Button } from '@/dashboard/components/ui/button';
import { Input } from '@/dashboard/components/ui/input';
import { Badge } from '@/dashboard/components/ui/badge';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/dashboard/components/ui/select';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/dashboard/components/ui/table';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuSubContent,
} from '@/dashboard/components/ui/dropdown-menu';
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
import { Card, CardContent } from '@/dashboard/components/ui/card';
import { toast } from '@/dashboard/hooks/use-toast';

import { useOrders, useUpdateOrderStatus, useCancelOrder } from '@/dashboard/hooks/queries/useOrders';
import {
    OrderStatus,
    ORDER_STATUS_LABELS,
    ORDER_STATUS_COLORS,
} from '@/dashboard/types/order';
import type { Order } from '@/dashboard/types/order';

export function OrderList() {
    const navigate = useNavigate();
    const [page, setPage] = useState(1);
    const [pageSize] = useState(10);
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [search, setSearch] = useState('');

    // Parse status filter
    const statusValue = statusFilter === 'all' ? undefined : Number(statusFilter);

    // Queries & mutations
    const { data: ordersData, isLoading, error, refetch } = useOrders(statusValue, page, pageSize);
    const updateStatusMutation = useUpdateOrderStatus();
    const cancelMutation = useCancelOrder();

    // Dialog state
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [orderToDelete, setOrderToDelete] = useState<Order | null>(null);

    // Extract data
    const orders = ordersData?.items || [];
    const totalCount = ordersData?.count || 0;
    const totalPages = Math.ceil(totalCount / pageSize);

    // Client-side search filter (backend already filters by status)
    const filteredOrders = useMemo(() => {
        if (!search.trim()) return orders;
        const q = search.toLowerCase();
        return orders.filter(
            (o) =>
                o.orderReference.toLowerCase().includes(q) ||
                o.customerName.toLowerCase().includes(q) ||
                o.customerPhone.includes(q)
        );
    }, [orders, search]);

    const handleStatusChange = async (orderId: number, newStatus: number) => {
        try {
            await updateStatusMutation.mutateAsync({ id: orderId, status: newStatus });
            toast({
                title: 'تم التحديث',
                description: `تم تغيير حالة الطلب إلى ${ORDER_STATUS_LABELS[newStatus]}`,
            });
        } catch {
            toast({
                title: 'خطأ',
                description: 'فشل في تحديث حالة الطلب',
                variant: 'destructive',
            });
        }
    };

    const handleDelete = async () => {
        if (!orderToDelete) return;
        try {
            await cancelMutation.mutateAsync(orderToDelete.id);
            toast({
                title: 'تم الإلغاء',
                description: `تم إلغاء الطلب ${orderToDelete.orderReference}`,
            });
        } catch {
            toast({
                title: 'خطأ',
                description: 'فشل في إلغاء الطلب',
                variant: 'destructive',
            });
        }
        setDeleteDialogOpen(false);
        setOrderToDelete(null);
    };

    const formatDate = (dateStr: string) => {
        const d = new Date(dateStr);
        return d.toLocaleDateString('ar-EG', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const formatPrice = (price: number) => {
        return `${price.toLocaleString('ar-EG')} ج.م`;
    };

    return (
        <div className="space-y-6 animate-fade-up">
            {/* Loading */}
            {isLoading && orders.length === 0 && (
                <div className="flex items-center justify-center p-12">
                    <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                </div>
            )}

            {/* Error */}
            {error && !isLoading && (
                <div className="bg-destructive/15 text-destructive p-4 rounded-lg flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5" />
                    <p>{(error as Error).message}</p>
                </div>
            )}

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">إدارة الطلبات</h1>
                    <p className="text-muted-foreground">
                        متابعة وإدارة طلبات العملاء ({totalCount} طلب)
                    </p>
                </div>
                <Button variant="outline" onClick={() => refetch()}>
                    <RefreshCcw className="w-4 h-4 me-2" />
                    تحديث
                </Button>
            </div>

            {/* Filters */}
            <Card>
                <CardContent className="p-4">
                    <div className="flex flex-col lg:flex-row gap-4">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                                placeholder="بحث بالاسم أو الرقم المرجعي أو الهاتف..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="ps-10"
                            />
                        </div>

                        {/* Status Filter */}
                        <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1); }}>
                            <SelectTrigger className="w-full lg:w-52">
                                <SelectValue placeholder="حالة الطلب" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">جميع الحالات</SelectItem>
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

            {/* Desktop Table View */}
            <div className="hidden md:block">
                <Card>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>رقم الطلب</TableHead>
                                    <TableHead>العميل</TableHead>
                                    <TableHead>الهاتف</TableHead>
                                    <TableHead>المبلغ</TableHead>
                                    <TableHead>الحالة</TableHead>
                                    <TableHead>التاريخ</TableHead>
                                    <TableHead className="w-12"></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredOrders.length === 0 && !isLoading ? (
                                    <TableRow>
                                        <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
                                            <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-30" />
                                            <p className="font-medium">لا توجد طلبات</p>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    filteredOrders.map((order) => (
                                        <TableRow key={order.id} className="table-hover-row cursor-pointer" onClick={() => navigate(`/dashboard/orders/${order.id}`)}>
                                            <TableCell>
                                                <span className="font-mono font-bold text-sm">{order.orderReference}</span>
                                            </TableCell>
                                            <TableCell>
                                                <span className="font-medium">{order.customerName}</span>
                                            </TableCell>
                                            <TableCell>
                                                <span className="text-sm" dir="ltr">{order.customerPhone}</span>
                                            </TableCell>
                                            <TableCell>
                                                <span className="font-bold">{formatPrice(order.totalPrice)}</span>
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant="outline"
                                                    className={ORDER_STATUS_COLORS[order.statusCode] || ''}
                                                >
                                                    {ORDER_STATUS_LABELS[order.statusCode] || order.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <span className="text-sm text-muted-foreground">
                                                    {formatDate(order.createdAt)}
                                                </span>
                                            </TableCell>
                                            <TableCell onClick={(e) => e.stopPropagation()}>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon">
                                                            <MoreHorizontal className="w-4 h-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuLabel>الإجراءات</DropdownMenuLabel>
                                                        <DropdownMenuSeparator />

                                                        {/* View Details */}
                                                        <DropdownMenuItem onClick={() => navigate(`/dashboard/orders/${order.id}`)}>
                                                            <Eye className="w-4 h-4 me-2" />
                                                            تفاصيل الطلب
                                                        </DropdownMenuItem>

                                                        {/* WhatsApp Link */}
                                                        {order.whatsAppUrl && (
                                                            <DropdownMenuItem asChild>
                                                                <a href={order.whatsAppUrl} target="_blank" rel="noopener noreferrer">
                                                                    <ExternalLink className="w-4 h-4 me-2" />
                                                                    واتساب العميل
                                                                </a>
                                                            </DropdownMenuItem>
                                                        )}

                                                        <DropdownMenuSeparator />

                                                        {/* Change Status submenu */}
                                                        <DropdownMenuSub>
                                                            <DropdownMenuSubTrigger>
                                                                <RefreshCcw className="w-4 h-4 me-2" />
                                                                تغيير الحالة
                                                            </DropdownMenuSubTrigger>
                                                            <DropdownMenuSubContent>
                                                                {Object.entries(ORDER_STATUS_LABELS).map(([key, label]) => (
                                                                    <DropdownMenuItem
                                                                        key={key}
                                                                        disabled={Number(key) === order.statusCode}
                                                                        onClick={() => handleStatusChange(order.id, Number(key))}
                                                                    >
                                                                        <Badge
                                                                            variant="outline"
                                                                            className={`${ORDER_STATUS_COLORS[Number(key)]} me-2 text-xs`}
                                                                        >
                                                                            {label}
                                                                        </Badge>
                                                                    </DropdownMenuItem>
                                                                ))}
                                                            </DropdownMenuSubContent>
                                                        </DropdownMenuSub>

                                                        <DropdownMenuSeparator />

                                                        {/* Cancel / Delete */}
                                                        {order.canBeModified && (
                                                            <DropdownMenuItem
                                                                className="text-destructive"
                                                                onClick={() => {
                                                                    setOrderToDelete(order);
                                                                    setDeleteDialogOpen(true);
                                                                }}
                                                            >
                                                                <Trash2 className="w-4 h-4 me-2" />
                                                                إلغاء الطلب
                                                            </DropdownMenuItem>
                                                        )}
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden space-y-3">
                {filteredOrders.length === 0 && !isLoading ? (
                    <Card>
                        <CardContent className="py-12 text-center text-muted-foreground">
                            <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-30" />
                            <p className="font-medium">لا توجد طلبات</p>
                        </CardContent>
                    </Card>
                ) : (
                    filteredOrders.map((order) => (
                        <Card key={order.id} className="card-hover cursor-pointer" onClick={() => navigate(`/dashboard/orders/${order.id}`)}>
                            <CardContent className="p-4">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <span className="font-mono font-bold text-sm">{order.orderReference}</span>
                                        <Badge
                                            variant="outline"
                                            className={`${ORDER_STATUS_COLORS[order.statusCode] || ''} ms-2`}
                                        >
                                            {ORDER_STATUS_LABELS[order.statusCode] || order.status}
                                        </Badge>
                                    </div>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                                                <MoreHorizontal className="w-4 h-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onClick={() => navigate(`/dashboard/orders/${order.id}`)}>
                                                <Eye className="w-4 h-4 me-2" />
                                                تفاصيل
                                            </DropdownMenuItem>
                                            {order.whatsAppUrl && (
                                                <DropdownMenuItem asChild>
                                                    <a href={order.whatsAppUrl} target="_blank" rel="noopener noreferrer">
                                                        <ExternalLink className="w-4 h-4 me-2" />
                                                        واتساب
                                                    </a>
                                                </DropdownMenuItem>
                                            )}
                                            <DropdownMenuSub>
                                                <DropdownMenuSubTrigger>
                                                    <RefreshCcw className="w-4 h-4 me-2" />
                                                    تغيير الحالة
                                                </DropdownMenuSubTrigger>
                                                <DropdownMenuSubContent>
                                                    {Object.entries(ORDER_STATUS_LABELS).map(([key, label]) => (
                                                        <DropdownMenuItem
                                                            key={key}
                                                            disabled={Number(key) === order.statusCode}
                                                            onClick={() => handleStatusChange(order.id, Number(key))}
                                                        >
                                                            {label}
                                                        </DropdownMenuItem>
                                                    ))}
                                                </DropdownMenuSubContent>
                                            </DropdownMenuSub>
                                            {order.canBeModified && (
                                                <>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem
                                                        className="text-destructive"
                                                        onClick={() => {
                                                            setOrderToDelete(order);
                                                            setDeleteDialogOpen(true);
                                                        }}
                                                    >
                                                        <Trash2 className="w-4 h-4 me-2" />
                                                        إلغاء
                                                    </DropdownMenuItem>
                                                </>
                                            )}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>

                                <div className="space-y-1.5 text-sm">
                                    <div className="flex items-center gap-2 text-foreground">
                                        <User className="w-4 h-4 text-muted-foreground shrink-0" />
                                        <span className="font-medium">{order.customerName}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Phone className="w-4 h-4 shrink-0" />
                                        <span dir="ltr">{order.customerPhone}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Clock className="w-4 h-4 shrink-0" />
                                        <span>{formatDate(order.createdAt)}</span>
                                    </div>
                                </div>

                                <div className="mt-3 pt-3 border-t flex items-center justify-between">
                                    <span className="text-lg font-bold text-primary">{formatPrice(order.totalPrice)}</span>
                                    <span className="text-xs text-muted-foreground">
                                        {order.items.length} منتج
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2">
                    <Button
                        variant="outline"
                        size="icon"
                        disabled={page <= 1}
                        onClick={() => setPage((p) => p - 1)}
                    >
                        <ChevronRight className="w-4 h-4" />
                    </Button>
                    <span className="text-sm text-muted-foreground px-3">
                        صفحة {page} من {totalPages}
                    </span>
                    <Button
                        variant="outline"
                        size="icon"
                        disabled={page >= totalPages}
                        onClick={() => setPage((p) => p + 1)}
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </Button>
                </div>
            )}

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>إلغاء الطلب</AlertDialogTitle>
                        <AlertDialogDescription>
                            هل أنت متأكد من إلغاء الطلب{' '}
                            <span className="font-bold">{orderToDelete?.orderReference}</span>؟
                            <br />
                            هذا الإجراء لا يمكن التراجع عنه.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>تراجع</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDelete}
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
