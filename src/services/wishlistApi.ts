import apiClient from '@/lib/api-client';

export interface WishlistResponse {
    userId: string;
    productIds: number[];
    count: number;
}

export const wishlistApi = {
    /**
     * Get user's wishlist items (returns product IDs)
     */
    getWishlist: async (): Promise<WishlistResponse> => {
        const response = await apiClient.get<WishlistResponse>('/WishList/get-favorites');
        return response.data;
    },

    /**
     * Add a product to the wishlist
     */
    addToWishlist: async (productId: number): Promise<void> => {
        await apiClient.post('/WishList/create', { productId });
    },

    /**
     * Remove a product from the wishlist
     */
    removeFromWishlist: async (productId: number): Promise<void> => {
        await apiClient.delete(`/WishList/Delete`, {
            params: { productId }
        });
    }
};
