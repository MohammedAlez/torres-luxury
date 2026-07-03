import { useState } from "react";
import { Product } from "../types";
import { X, Check, Truck, ShieldCheck, ShoppingBag, Zap } from "lucide-react";
import { motion } from "motion/react";

interface ProductDetailProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, size: string, color: string, quantity: number) => void;
  onQuickOrder: (product: Product, size: string, color: string, quantity: number) => void;
}

export default function ProductDetail({
  product,
  onClose,
  onAddToBag,
  onQuickOrder,
}: ProductDetailProps) {
  if (!product) return null;

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "");
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || "");
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const activeColorHex = product.colors.find((c) => c.name === selectedColor)?.value || product.colors.find((c) => c.name === selectedColor)?.hex || "";

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-DZ").format(price) + " DA";
  };

  const handleAddToBag = () => {
    onAddToBag(product, selectedSize, selectedColor, quantity);
  };

  const handleQuickOrder = () => {
    onQuickOrder(product, selectedSize, selectedColor, quantity);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Backdrop overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
      />

      {/* Modal Positioning */}
      <div className="flex min-h-screen items-center justify-center p-4 text-center sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          className="relative transform overflow-hidden bg-white text-left shadow-2xl transition-all w-full max-w-5xl my-8 flex flex-col md:grid md:grid-cols-12 rounded-none border border-neutral-100"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 p-2 text-neutral-400 hover:text-black hover:bg-neutral-100 rounded-full transition-all focus:outline-none cursor-pointer"
            aria-label="Fermer"
          >
            <X size={20} />
          </button>

          {/* Left Column: Multi-Image Showcase (5 columns) */}
          <div className="md:col-span-6 bg-neutral-50 p-6 flex flex-col justify-between">
            {/* Main Stage Image */}
            <div className="aspect-[3/4] w-full overflow-hidden bg-neutral-100 mb-4 shadow-inner relative group">
              <img
                src={product.images[activeImageIdx]}
                alt={`${product.name} active view`}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-102"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Thumbnails list */}
            {product.images.length > 1 && (
              <div className="flex gap-3 justify-center">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative w-16 h-20 overflow-hidden border-2 bg-white transition-all ${
                      idx === activeImageIdx ? "border-black scale-102 shadow-sm" : "border-neutral-200 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt="Thumbnail view"
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Interactive Details & Selectors (6 columns + 1 gap) */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col h-full justify-between">
            <div>
              {/* Category Breadcrumb */}
              <span className="text-[10px] font-bold tracking-[0.2em] text-neutral-400 uppercase block mb-1">
                TORRES LUXURY • {product.category}
              </span>

              {/* Title */}
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                <h2 className="font-serif text-xl sm:text-2xl font-black text-neutral-900 uppercase tracking-wider leading-tight">
                  {product.frenchName || product.name}
                </h2>
                {product.arabicName && (
                  <span className="text-sm sm:text-base font-bold text-neutral-500 font-serif select-none" dir="rtl">
                    {product.arabicName}
                  </span>
                )}
              </div>

              {/* Price section */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-xl font-extrabold text-neutral-900 font-sans">
                  {formatPrice(product.price)}
                </span>
                {product.oldPrice && product.oldPrice > product.price && (
                  <>
                    <span className="text-sm text-neutral-400 line-through font-semibold">
                      {formatPrice(product.oldPrice)}
                    </span>
                    <span className="bg-red-50 text-red-600 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 border border-red-100">
                      Économisez {formatPrice(product.oldPrice - product.price)}
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <div className="mb-6 pb-6 border-b border-neutral-100 space-y-2.5 text-left">
                <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed tracking-wide">
                  {product.description}
                </p>
                {product.arabicDescription && (
                  <p className="text-neutral-400 text-xs leading-relaxed font-serif text-right" dir="rtl">
                    {product.arabicDescription}
                  </p>
                )}
              </div>

              {/* Color Selector */}
              <div className="mb-5 text-left">
                <span className="text-xs font-bold uppercase tracking-widest text-neutral-800 block mb-2.5">
                  Couleur: <span className="text-neutral-400 font-medium normal-case">
                    {product.colors.find((c) => c.name === selectedColor)?.frenchName || selectedColor}
                    {product.colors.find((c) => c.name === selectedColor)?.arabicName ? ` (${product.colors.find((c) => c.name === selectedColor)?.arabicName})` : ""}
                  </span>
                </span>
                <div className="flex gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`relative w-8 h-8 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                        selectedColor === color.name
                          ? "border-black scale-108 shadow-md"
                          : "border-neutral-200 hover:scale-104"
                      }`}
                      style={{ backgroundColor: color.value || color.hex }}
                      title={color.frenchName || color.name}
                    >
                      {selectedColor === color.name && (
                        <Check
                          size={12}
                          className={(color.value || color.hex || "").toLowerCase() === "#ffffff" ? "text-black" : "text-white"}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mb-6 text-left">
                <div className="flex justify-between items-center mb-2.5">
                  <span className="text-xs font-bold uppercase tracking-widest text-neutral-800">
                    Taille:
                  </span>
                  <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">
                    Guide des tailles
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-12 h-10 px-3 text-xs font-bold tracking-widest uppercase border transition-all cursor-pointer ${
                        selectedSize === size
                          ? "border-black bg-black text-white"
                          : "border-neutral-200 bg-white text-neutral-800 hover:border-black"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-8 flex items-center gap-4 text-left">
                <span className="text-xs font-bold uppercase tracking-widest text-neutral-800">
                  Quantité:
                </span>
                <div className="flex items-center border border-neutral-200 h-10">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3.5 hover:bg-neutral-50 h-full text-sm font-semibold transition-colors"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-xs font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3.5 hover:bg-neutral-50 h-full text-sm font-semibold transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons Frame */}
            <div>
              {/* Primary Add to Cart and Quick Checkout Buttons */}
              <div className="flex flex-col gap-3">
                {/* Immediate Instant Checkout COD Button (Algerian Specialty) */}
                <button
                  onClick={handleQuickOrder}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 text-xs font-bold tracking-[0.25em] uppercase transition-all duration-300 flex items-center justify-center gap-2.5 shadow-sm hover:scale-[1.01] cursor-pointer"
                >
                  <Zap size={14} className="fill-current text-white" />
                  <span>Achat Rapide (Paiement à la livraison)</span>
                </button>

                <button
                  onClick={handleAddToBag}
                  className="w-full bg-black hover:bg-neutral-900 text-white py-4 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer hover:scale-[1.01]"
                >
                  <ShoppingBag size={14} />
                  <span>Ajouter au Panier</span>
                </button>
              </div>

              {/* Algerian Shipping & Security trust info list */}
              <div className="mt-6 pt-5 border-t border-neutral-100 grid grid-cols-2 gap-4">
                <div className="flex items-start gap-2 text-left">
                  <Truck size={16} className="text-neutral-900 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block text-[11px] font-bold text-neutral-800 leading-tight">
                      Livraison 58 Wilayas
                    </span>
                    <span className="text-[9px] text-neutral-400">
                      Chez vous en 24h à 72h
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-left">
                  <ShieldCheck size={16} className="text-neutral-900 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block text-[11px] font-bold text-neutral-800 leading-tight">
                      Paiement Sécurisé COD
                    </span>
                    <span className="text-[9px] text-neutral-400">
                      Payez quand vous recevez
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </div>
  );
}
