// Dashboard Order Types - matches backend DTOs

export enum OrderStatus {
    Pending = 0,
    Confirmed = 1,
    StoreVisit = 2,
    Modified = 3,
    Completed = 4,
    Cancelled = 5,
}

export const ORDER_STATUS_LABELS: Record<number, string> = {
    [OrderStatus.Pending]: 'قيد الانتظار',
    [OrderStatus.Confirmed]: 'مؤكد',
    [OrderStatus.Cancelled]: 'ملغي',
};

export const ORDER_STATUS_COLORS: Record<number, string> = {
    [OrderStatus.Pending]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    [OrderStatus.Confirmed]: 'bg-blue-100 text-blue-800 border-blue-200',
    [OrderStatus.StoreVisit]: 'bg-purple-100 text-purple-800 border-purple-200',
    [OrderStatus.Modified]: 'bg-orange-100 text-orange-800 border-orange-200',
    [OrderStatus.Completed]: 'bg-green-100 text-green-800 border-green-200',
    [OrderStatus.Cancelled]: 'bg-red-100 text-red-800 border-red-200',
};

export interface OrderItem {
    id: number;
    productId: number;
    productName: string;
    unitPrice: number;
    quantity: number;
    subtotal: number;
    color?: string;
    size?: string;
    imageUrl?: string;
}

export interface Order {
    id: number;
    orderReference: string;
    createdAt: string;
    updatedAt?: string;
    customerName: string;
    customerPhone: string;
    customerAddress: string;
    totalPrice: number;
    status: string;
    statusCode: number;
    notes?: string;
    items: OrderItem[];
    whatsAppUrl: string;
    canBeModified: boolean;
}

export interface OrdersResponse {
    pageIndex: number;
    pageSize: number;
    count: number;
    items: Order[];
}
