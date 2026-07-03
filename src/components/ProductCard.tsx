import { useState } from "react";
import { Product } from "../types";
import { motion } from "motion/react";
import { Eye, ShoppingBag } from "lucide-react";

interface ProductCardProps {
  key?: string;
  product: Product;
  onViewDetails: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export default function ProductCard({
  product,
  onViewDetails,
  onQuickAdd,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Format currency in Dinar (DA) with spacing for readability
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-DZ").format(price) + " DA";
  };

  const hasSale = product.oldPrice && product.oldPrice > product.price;
  const discountPercentage = hasSale
    ? Math.round(((product.oldPrice! - product.price) / product.oldPrice!) * 100)
    : 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group flex flex-col h-full bg-white relative cursor-pointer"
      onClick={() => onViewDetails(product)}
    >
      {/* Product Image Stage */}
      <div className="relative aspect-[3/4] w-full bg-neutral-50 overflow-hidden mb-4 shadow-sm border border-neutral-100">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
          {(product.isNew || product.isNewArrival) && (
            <span className="bg-black text-white text-[9px] font-bold tracking-widest uppercase px-2.5 py-1">
              NOUVEAU
            </span>
          )}
          {hasSale && (
            <span className="bg-red-600 text-white text-[9px] font-bold tracking-widest uppercase px-2.5 py-1">
              -{discountPercentage}%
            </span>
          )}
          {product.isBestSeller && !(product.isNew || product.isNewArrival) && (
            <span className="bg-neutral-800 text-white text-[9px] font-bold tracking-widest uppercase px-2.5 py-1">
              BEST SELLER
            </span>
          )}
        </div>

        {/* Dynamic Image Display (Hover swaps images) */}
        <div className="w-full h-full relative">
          <img
            src={product.images[0]}
            alt={product.name}
            className={`w-full h-full object-cover object-top transition-all duration-700 ease-out ${
              isHovered && product.images[1] ? "opacity-0 scale-102" : "opacity-100 scale-100"
            }`}
            referrerPolicy="no-referrer"
          />
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-out ${
                isHovered ? "opacity-100 scale-100" : "opacity-0 scale-98"
              }`}
              referrerPolicy="no-referrer"
            />
          )}
        </div>

      </div>

      {/* Product Text Details */}
      <div className="flex flex-col flex-grow text-left px-1">
        {/* Color Indicators */}
        <div className="flex gap-1.5 mb-2">
          {product.colors.map((color) => (
            <span
              key={color.name}
              className="w-2.5 h-2.5 rounded-full border border-neutral-300 shadow-2xs block"
              style={{ backgroundColor: color.value || color.hex }}
              title={color.frenchName || color.name}
            />
          ))}
        </div>

        {/* Name */}
        <h3 className="font-sans text-xs font-bold tracking-widest text-neutral-900 uppercase group-hover:text-neutral-500 transition-colors mb-1.5 truncate flex justify-between items-center w-full gap-2">
          <span>{product.frenchName || product.name}</span>
          {product.arabicName && (
            <span className="text-[11px] text-neutral-400 font-semibold pr-1 font-serif select-none" dir="rtl">
              {product.arabicName}
            </span>
          )}
        </h3>

        {/* Price Tag */}
        <div className="flex items-baseline gap-2.5 mt-auto">
          <span className="text-sm font-bold text-neutral-900 font-sans">
            {formatPrice(product.price)}
          </span>
          {hasSale && (
            <span className="text-xs text-neutral-400 line-through font-medium">
              {formatPrice(product.oldPrice!)}
            </span>
          )}
        </div>

        {/* Available sizes helper */}
        <span className="text-[10px] text-neutral-400 font-medium mt-1 uppercase">
          Tailles: {product.sizes.join(", ")}
        </span>

        {/* Prominent Always-Visible Add to Cart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onQuickAdd(product);
          }}
          className="mt-4 w-full bg-black hover:bg-neutral-800 text-white py-3.5 px-4 text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-xs border border-black hover:scale-[1.01]"
        >
          <ShoppingBag size={13} />
          <span>Ajouter au panier</span>
        </button>
      </div>
    </motion.div>
  );
}
