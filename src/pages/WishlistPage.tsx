import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useWishlist } from '@/hooks/useWishlist';
import { productService } from '@/services/product.service';
import ProductCard from '@/components/products/ProductCard';
import { Product } from '@/types/product';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';

export default function WishlistPage() {
    const { wishlistIds, isLoading: isIdsLoading, count } = useWishlist();
    const { isAuthenticated, isLoading: isAuthLoading } = useAuth();
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoadingProducts, setIsLoadingProducts] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const fetchProducts = async () => {
            if (!wishlistIds || wishlistIds.length === 0) {
                if (isMounted) {
                    setProducts([]);
                    setIsLoadingProducts(false);
                }
                return;
            }

            setIsLoadingProducts(true);
            try {
                // Fetch all products in parallel
                const promises = wishlistIds.map(async (id) => {
                    try {
                        return await productService.getProductById(id.toString());
                    } catch (error) {
                        console.warn(`Failed to fetch product ${id}`, error);
                        return null; // Return null for failed fetches
                    }
                });

                const results = await Promise.all(promises);

                if (isMounted) {
                    // Filter out nulls (failed fetches) and ensure valid objects
                    setProducts(results.filter((p): p is Product => p !== null && (p.id !== undefined || p.name !== undefined)));
                    setIsLoadingProducts(false);
                }
            } catch (error) {
                console.error("Failed to fetch wishlist products", error);
                if (isMounted) setIsLoadingProducts(false);
            }
        };

        if (!isIdsLoading) {
            fetchProducts();
        }
    }, [wishlistIds, isIdsLoading]);

    if (isAuthLoading || (isAuthenticated && isIdsLoading && isLoadingProducts && products.length === 0)) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-wood-brown"></div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <Heart className="w-10 h-10 text-gray-400" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900">المفضلة</h1>
                <p className="text-gray-500 max-w-md">
                    يجب عليك تسجيل الدخول لعرض قائمة المفضلة الخاصة بك وإضافة المنتجات إليها.
                </p>
                <Link to="/login">
                    <Button className="bg-wood-brown hover:bg-wood-brown/90 text-white min-w-[200px]">
                        تسجيل الدخول
                    </Button>
                </Link>
            </div>
        );
    }

    if (!isLoadingProducts && products.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <Heart className="w-10 h-10 text-gray-400" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900">المفضلة فارغة</h1>
                <p className="text-gray-500 max-w-md">
                    لم تقم بإضافة أي منتجات للمفضلة بعد. تصفح المنتجات وأضف ما يعجبك!
                </p>
                <Link to="/products">
                    <Button className="bg-wood-brown hover:bg-wood-brown/90 text-white min-w-[200px]">
                        تصفح المنتجات
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-16 bg-[#faf9f6]">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="mb-10 space-y-6">
                    {/* Line 1: Title */}
                    <div className="flex items-center gap-3">
                        <Heart className="w-8 h-8 text-wood-brown fill-wood-brown/10" />
                        <h1 className="text-3xl md:text-4xl font-black text-gray-900 font-kufi">قائمة المفضلة</h1>
                    </div>

                    {/* Line 2: Count & Action Button */}
                    <div className="flex items-center justify-between gap-4">
                        <span className="text-base md:text-lg font-bold bg-white border border-gray-100 text-gray-600 px-5 py-2.5 rounded-2xl shadow-sm">
                            <span className="text-wood-brown font-black ml-1">{products.length}</span>
                            منتجات في قائمتك
                        </span>
                        <Link to="/products">
                            <Button variant="outline" className="gap-2 border-wood-brown text-wood-brown rounded-2xl hover:bg-wood-brown hover:text-white h-12 px-6 font-bold transition-all duration-300">
                                <ShoppingBag size={18} />
                                <span className="hidden sm:inline">العودة للمنتجات</span>
                                <span className="sm:hidden">العودة</span>
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {products.map((product, index) => (
                        <div key={product.id || index} className="h-[420px]">
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
