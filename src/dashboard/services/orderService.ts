// Dashboard Order Service

import type { Order, OrdersResponse } from '@/dashboard/types/order';

const API_BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL || 'https://tophomedev.runasp.net';

function getHeaders(): HeadersInit {
    const token = localStorage.getItem('accessToken');
    return {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
    };
}

export const orderService = {
    /**
     * GET /api/order - List orders (paginated, optional status filter)
     */
    async getOrders(
        status?: number,
        pageIndex: number = 1,
        pageSize: number = 10
    ): Promise<OrdersResponse> {
        const params = new URLSearchParams({
            pageIndex: pageIndex.toString(),
            pageSize: pageSize.toString(),
        });
        if (status !== undefined && status !== -1) {
            params.append('status', status.toString());
        }

        const response = await fetch(`${API_BASE_URL}/api/order?${params}`, {
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch orders: ${response.status}`);
        }

        return response.json();
    },

    /**
     * GET /api/order/{id} - Get single order
     */
    async getOrderById(id: number): Promise<Order> {
        const response = await fetch(`${API_BASE_URL}/api/order/${id}`, {
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch order: ${response.status}`);
        }

        return response.json();
    },

    /**
     * PATCH /api/order/{id}/status - Update order status
     */
    async updateOrderStatus(id: number, newStatus: number): Promise<Order> {
        const response = await fetch(`${API_BASE_URL}/api/order/${id}/status`, {
            method: 'PATCH',
            headers: getHeaders(),
            body: JSON.stringify(newStatus),
        });

        if (!response.ok) {
            throw new Error(`Failed to update order status: ${response.status}`);
        }

        return response.json();
    },

    /**
     * POST /api/order/{id}/cancel - Cancel (delete) an order
     */
    async cancelOrder(id: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/api/order/${id}/cancel`, {
            method: 'POST',
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error(`Failed to cancel order: ${response.status}`);
        }
    },
};
