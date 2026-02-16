import { Heart } from "lucide-react";
import { useWishlist } from "@/hooks/useWishlist";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface WishlistButtonProps {
    productId: number | string;
    className?: string;
    iconSize?: number;
}

export function WishlistButton({ productId, className, iconSize = 20 }: WishlistButtonProps) {
    const numericId = Number(productId);
    const { toggleWishlist, isInWishlist, isAdding, isRemoving } = useWishlist();
    const isAdded = isInWishlist(numericId);
    const isLoading = isAdding || isRemoving;

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigation if inside a link
        e.stopPropagation();
        toggleWishlist(numericId);
    };

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={handleClick}
            disabled={isLoading}
            className={cn(
                "rounded-full hover:bg-red-50 hover:text-red-500 transition-colors",
                isAdded ? "text-red-500" : "text-gray-400",
                className
            )}
            aria-label={isAdded ? "إزالة من المفضلة" : "إضافة للمفضلة"}
        >
            <Heart
                size={iconSize}
                className={cn(
                    "transition-all duration-300",
                    isAdded ? "fill-red-500 text-red-500 scale-110" : "scale-100"
                )}
            />
        </Button>
    );
}
