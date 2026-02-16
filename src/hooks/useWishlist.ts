import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { wishlistApi } from '@/services/wishlistApi';
import { toast } from 'sonner';
import { useAuth } from './useAuth';
import { useNavigate } from 'react-router-dom';

export const useWishlist = () => {
    const queryClient = useQueryClient();
    const { isAuthenticated, isLoading: isAuthLoading } = useAuth();
    const navigate = useNavigate();

    // Fetch Wishlist IDs
    const { data, isLoading, error } = useQuery({
        queryKey: ['wishlist'],
        queryFn: wishlistApi.getWishlist,
        staleTime: 1000 * 60 * 5, // Cache for 5 minutes
        retry: false, // Don't retry if user is not logged in (401)
    });

    const wishlistIds = data?.productIds || [];

    // Add Mutation
    const addMutation = useMutation({
        mutationFn: wishlistApi.addToWishlist,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['wishlist'] });
            toast.success('تمت الإضافة للمفضلة');
        },
        onError: (error: any) => {
            if (error?.message?.includes('401') || error?.message?.includes('Unauthorized')) {
                toast.error('يجب تسجيل الدخول لإضافة للمفضلة');
            } else {
                toast.error('فشل إضافة المنتج للمفضلة');
            }
        }
    });

    // Remove Mutation
    const removeMutation = useMutation({
        mutationFn: wishlistApi.removeFromWishlist,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['wishlist'] });
            toast.success('تم الحذف من المفضلة');
        },
        onError: (error: any) => {
            toast.error(error?.message || 'فشل حذف المنتج من المفضلة');
        }
    });

    // Helpers
    const isInWishlist = (productId: number) => isAuthenticated && wishlistIds.includes(productId);

    const toggleWishlist = (productId: number) => {
        if (!isAuthLoading && !isAuthenticated) {
            navigate('/login');
            return;
        }

        if (isInWishlist(productId)) {
            removeMutation.mutate(productId);
        } else {
            addMutation.mutate(productId);
        }
    };

    return {
        wishlistIds,
        count: data?.count || 0,
        isInWishlist,
        isLoading,
        error,
        addToWishlist: addMutation.mutate,
        removeFromWishlist: removeMutation.mutate,
        toggleWishlist,
        isAdding: addMutation.isPending,
        isRemoving: removeMutation.isPending
    };
};
