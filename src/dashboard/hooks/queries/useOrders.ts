// React Query hooks for order management

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { orderService } from '@/dashboard/services/orderService';

export function useOrders(status?: number, pageIndex: number = 1, pageSize: number = 10) {
    return useQuery({
        queryKey: ['dashboard-orders', status, pageIndex, pageSize],
        queryFn: () => orderService.getOrders(status, pageIndex, pageSize),
        staleTime: 30_000,
    });
}

export function useUpdateOrderStatus() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, status }: { id: number; status: number }) =>
            orderService.updateOrderStatus(id, status),
        onSuccess: (updatedOrder) => {
            // Update the specific order in the cache
            queryClient.setQueryData(['dashboard-order', updatedOrder.id], updatedOrder);

            // Invalidate the specific order to be safe (refetch)
            queryClient.invalidateQueries({ queryKey: ['dashboard-order', updatedOrder.id] });

            // Invalidate the orders list
            queryClient.invalidateQueries({ queryKey: ['dashboard-orders'] });
        },
    });
}

export function useCancelOrder() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) => orderService.cancelOrder(id),
        onSuccess: (_, id) => {
            // Invalidate the specific order
            queryClient.invalidateQueries({ queryKey: ['dashboard-order', id] });
            // Invalidate the orders list
            queryClient.invalidateQueries({ queryKey: ['dashboard-orders'] });
        },
    });
}
