import { memo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Eye, ShoppingBag } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import type { Product } from '@/types/product'
import { formatPrice, getFullImageUrl, cn } from '@/lib/utils'
import { translateProductName, translateCategory } from '@/lib/translate'
import AddToCartButton from '@/components/cart/AddToCartButton'
import { getProductUrl } from '@/lib/slug'
import { WishlistButton } from '@/components/shared/WishlistButton'

interface ProductCardProps {
  product: Product
  index?: number
}

import { useFooterQuery } from '@/hooks/queries/useFooterQuery'
import { PHONE_NUMBER } from '@/lib/constants'

const ProductCard = memo(({ product, index = 0 }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false)
  const { footer } = useFooterQuery()
  const dynamicPhone = footer?.contact?.whatsAppNumber || footer?.contact?.phone || PHONE_NUMBER

  const mainImage = getFullImageUrl(product.images?.[0])
  const hoverImage = getFullImageUrl(product.images?.[1] || product.images?.[0])
  const hasDiscount = product.originalPrice > product.currentPrice
  const discountPercentage = hasDiscount
    ? Math.round(((product.originalPrice - product.currentPrice) / product.originalPrice) * 100)
    : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1] as any,
      }}
      whileHover={{ y: -8 }}
      className={cn(
        "group relative h-full flex flex-col rounded-2xl overflow-hidden",
        "bg-white border border-gray-100",
        "shadow-[0_2px_10px_rgba(0,0,0,0.04)]",
        "hover:shadow-[0_20px_40px_rgba(0,0,0,0.08),0_8px_16px_rgba(212,175,55,0.06)]",
        "transition-shadow duration-500 ease-out"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badges */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-1.5">
        {hasDiscount && (
          <motion.span
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 + index * 0.05 }}
            className="bg-gradient-to-r from-red-500 to-rose-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-lg shadow-red-200/50"
          >
            خصم {discountPercentage}%
          </motion.span>
        )}
        {product.inStock && (
          <motion.span
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 + index * 0.05 }}
            className="bg-gradient-to-r from-emerald-500 to-green-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-lg shadow-emerald-200/50"
          >
            متوفر
          </motion.span>
        )}
      </div>

      {/* Wishlist Button */}
      <div className="absolute top-4 left-4 z-20">
        <WishlistButton
          productId={product.id}
          className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md shadow-lg hover:bg-red-50 dark:hover:bg-red-900/30 text-gray-400 hover:scale-110 transition-all duration-300"
        />
      </div>

      {/* Image Container */}
      <Link
        to={getProductUrl(product.name, product.id)}
        className="relative h-[220px] w-full block overflow-hidden focus:ring-2 focus:ring-wood-brown outline-none"
        aria-label={`عرض تفاصيل ${translateProductName(product.name)}`}
      >
        {/* Main Image */}
        <img
          src={mainImage}
          alt={translateProductName(product.name)}
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:opacity-0"
          loading="lazy"
        />
        {/* Hover Image */}
        <img
          src={hoverImage}
          alt={`${translateProductName(product.name)} - منظر بديل`}
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out opacity-0 group-hover:opacity-100 group-hover:scale-105"
        />

        {/* Quick View Overlay */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent hidden sm:flex items-end justify-center pb-4"
            >
              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 10, opacity: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-md text-sm font-bold text-gray-800 dark:text-gray-200 shadow-xl"
              >
                <Eye size={14} />
                عرض سريع
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-grow text-right p-4 pt-4">
        {/* Category & Rating */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-400 dark:text-gray-500 font-medium tracking-wide">
            {translateCategory(product.category)}
          </span>
          {product.rating > 0 && (
            <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-900/20 px-2 py-0.5 rounded-full" aria-label={`تقييم: ${product.rating} من 5`}>
              <Star size={11} className="text-[#D4AF37] fill-[#D4AF37]" aria-hidden="true" />
              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400">{product.rating}</span>
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className="text-[15px] font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-wood-brown transition-colors duration-300 leading-relaxed">
          <Link
            to={getProductUrl(product.name, product.id)}
            className="focus:underline outline-none"
          >
            {translateProductName(product.name)}
          </Link>
        </h3>

        {/* Price Section */}
        <div className="mb-4">
          <div className="flex items-baseline justify-start gap-2">
            <span className="text-xl font-black text-wood-brown tracking-tight">
              {formatPrice(product.currentPrice)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-gray-400 line-through decoration-red-300">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto flex gap-2">
          <AddToCartButton
            product={product}
            className={cn(
              "flex-1 h-[42px] rounded-xl font-bold text-[13px]",
              "bg-gradient-to-r from-wood-brown to-wood-brown/90 hover:from-wood-brown/90 hover:to-wood-brown",
              "text-white shadow-md shadow-wood-brown/15 hover:shadow-lg hover:shadow-wood-brown/25",
              "transition-all duration-300 active:scale-[0.97]"
            )}
            size="sm"
          />
          <a
            href={`https://wa.me/${dynamicPhone.replace('+', '')}?text=${encodeURIComponent(`السلام عليكم، أريد الاستفسار عن المنتج: ${translateProductName(product.name)}\nالرابط: ${window.location.origin}${getProductUrl(product.name, product.id)}`)}`}
            target="_blank"
            rel="noreferrer"
            className={cn(
              "flex-[0.35] h-[42px] flex items-center justify-center rounded-xl",
              "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400",
              "border border-emerald-200 dark:border-emerald-800",
              "hover:bg-emerald-100 dark:hover:bg-emerald-900/40 hover:scale-105",
              "transition-all duration-300 active:scale-95"
            )}
            title="استفسر عبر واتساب"
          >
            <FaWhatsapp size={20} />
          </a>
        </div>
      </div>

      {/* Decorative glow on hover */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[#D4AF37]/15 transition-all duration-500 pointer-events-none" />
    </motion.div>
  )
})

ProductCard.displayName = 'ProductCard'

export default ProductCard