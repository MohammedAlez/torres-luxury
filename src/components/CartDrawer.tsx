import React, { useState } from "react";
import { CartItem, OrderInfo, Wilaya } from "../types";
import { ALGERIAN_WILAYAS } from "../data/wilayas";
import { X, Trash2, Phone, Truck, CheckCircle2, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  onPlaceOrder: (orderInfo: OrderInfo, shippingCost: number, totalCost: number) => void;
  forceDirectProduct?: { product: any; size: string; color: string; quantity: number } | null;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  forceDirectProduct = null,
}: CartDrawerProps) {
  if (!isOpen) return null;

  // Decide whether we are checkout-ing the normal cart or a direct product buy
  const activeItems: { product: any; quantity: number; selectedSize: string; selectedColor: string }[] =
    forceDirectProduct
      ? [
          {
            product: forceDirectProduct.product,
            quantity: forceDirectProduct.quantity,
            selectedSize: forceDirectProduct.size,
            selectedColor: forceDirectProduct.color,
          },
        ]
      : cartItems;

  const isDirectBuy = !!forceDirectProduct;

  // Form Fields State
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [phone2, setPhone2] = useState("");
  const [selectedWilayaCode, setSelectedWilayaCode] = useState("16"); // Default Algiers
  const [commune, setCommune] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<"home" | "stopdesk">("home");
  const [notes, setNotes] = useState("");
  
  // Validation error state
  const [formError, setFormError] = useState("");

  // Get active wilaya details for shipping fees
  const currentWilaya = ALGERIAN_WILAYAS.find((w) => w.code === selectedWilayaCode) || ALGERIAN_WILAYAS[0];
  const shippingCost = deliveryMethod === "home" ? currentWilaya.shippingHome : currentWilaya.shippingDesk;

  // Calculate costs
  const itemsSubtotal = activeItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const orderTotal = itemsSubtotal + shippingCost;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-DZ").format(price) + " DA";
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    // Simple Algerian Phone format check: Must start with 05, 06, 07 and be 10 digits
    const cleanedPhone = phone.replace(/\s+/g, "");
    if (!fullName.trim()) {
      setFormError("Veuillez saisir votre nom complet.");
      return;
    }
    if (!phone.trim()) {
      setFormError("Veuillez saisir votre numéro de téléphone.");
      return;
    }
    if (cleanedPhone.length < 9 || !/^(05|06|07|02|03|04)/.test(cleanedPhone)) {
      setFormError("Numéro de téléphone invalide (ex: 0795842592).");
      return;
    }
    if (!commune.trim()) {
      setFormError("Veuillez indiquer votre commune / ville.");
      return;
    }
    if (!address.trim() && deliveryMethod === "home") {
      setFormError("Veuillez saisir votre adresse de livraison.");
      return;
    }

    const orderInfo: OrderInfo = {
      fullName,
      phone,
      phone2: phone2 || undefined,
      wilaya: currentWilaya.name,
      commune,
      address: deliveryMethod === "home" ? address : `Stop Desk (Bureau) - Wilaya de ${currentWilaya.name}`,
      deliveryMethod,
      notes: notes || undefined,
    };

    onPlaceOrder(orderInfo, shippingCost, orderTotal);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      <div className="absolute inset-0 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 transition-opacity"
        />

        {/* Sliding Panel */}
        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-0 sm:pl-10">
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 250 }}
            className="pointer-events-auto w-screen max-w-lg bg-white shadow-2xl flex flex-col justify-between h-full"
          >
            {/* Drawer Header */}
            <div className="px-5 py-6 bg-neutral-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-white" />
                <h2 className="font-serif text-lg font-extrabold tracking-widest uppercase">
                  {isDirectBuy ? "Achat Rapide COD" : "Votre Panier"}
                </h2>
                <span className="bg-white/15 px-2 py-0.5 rounded-full text-[10px] font-bold font-mono text-neutral-300">
                  {activeItems.length} article(s)
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-neutral-400 hover:text-white hover:bg-white/10 rounded-full transition-all focus:outline-none cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Content (Products + Checkout Form) */}
            <div className="flex-1 overflow-y-auto px-5 py-6 space-y-8">
              {activeItems.length === 0 ? (
                /* Empty Cart State */
                <div className="py-16 text-center flex flex-col items-center justify-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400">
                    <ShoppingBag size={28} />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-800">
                    Votre panier est vide
                  </h3>
                  <p className="text-xs text-neutral-500 max-w-xs leading-relaxed">
                    Découvrez nos collections pour ajouter des articles d'exception à votre look.
                  </p>
                  <button
                    onClick={onClose}
                    className="bg-black text-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    Continuer le shopping
                  </button>
                </div>
              ) : (
                <>
                  {/* Cart Items List */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-400 border-b border-neutral-100 pb-2">
                      Articles commandés
                    </h3>
                    <div className="divide-y divide-neutral-100">
                      {activeItems.map((item, idx) => (
                        <div key={idx} className="py-4 flex gap-4 text-left">
                          {/* Image */}
                          <div className="w-16 h-20 bg-neutral-50 flex-shrink-0 overflow-hidden border border-neutral-100">
                            <img
                              src={item.product.images[0]}
                              alt={item.product.name}
                              className="w-full h-full object-cover object-top"
                              referrerPolicy="no-referrer"
                            />
                          </div>

                          {/* Text Info */}
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <h4 className="text-[11px] font-bold uppercase text-neutral-900 tracking-wider leading-tight line-clamp-1">
                                {item.product.name}
                              </h4>
                              <div className="flex flex-wrap gap-2 text-[10px] text-neutral-400 font-semibold uppercase tracking-wider mt-1">
                                <span>Taille: {item.selectedSize}</span>
                                <span>•</span>
                                <span>Couleur: {item.selectedColor}</span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between mt-2">
                              {/* Quantity Editor (disable if direct buy) */}
                              {!isDirectBuy ? (
                                <div className="flex items-center border border-neutral-200 h-7 rounded-sm">
                                  <button
                                    onClick={() => onUpdateQuantity(idx, Math.max(1, item.quantity - 1))}
                                    className="px-2 hover:bg-neutral-50 text-xs font-bold h-full"
                                  >
                                    -
                                  </button>
                                  <span className="w-6 text-center text-[10px] font-extrabold">{item.quantity}</span>
                                  <button
                                    onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                                    className="px-2 hover:bg-neutral-50 text-xs font-bold h-full"
                                  >
                                    +
                                  </button>
                                </div>
                              ) : (
                                <span className="text-xs font-bold text-neutral-500">
                                  Quantité: {item.quantity}
                                </span>
                              )}

                              <div className="flex items-center gap-3">
                                <span className="text-xs font-extrabold text-neutral-950 font-sans">
                                  {formatPrice(item.product.price * item.quantity)}
                                </span>
                                {!isDirectBuy && (
                                  <button
                                    onClick={() => onRemoveItem(idx)}
                                    className="text-neutral-300 hover:text-red-600 transition-colors p-1"
                                    title="Retirer"
                                  >
                                    <Trash2 size={13} />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Algerian COD Checkout Form */}
                  <form onSubmit={handleSubmitOrder} className="space-y-5 border-t border-neutral-100 pt-6 text-left">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-900">
                        Formulaire de Commande (COD)
                      </h3>
                      <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-sm font-semibold">
                        Paiement à la livraison
                      </span>
                    </div>

                    {formError && (
                      <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs font-medium rounded-none">
                        ⚠️ {formError}
                      </div>
                    )}

                    {/* Full Name */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                        Nom et Prénom *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Mohamed Benchaâbane"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-3 py-2.5 text-xs border border-neutral-200 focus:border-black focus:outline-none rounded-none placeholder-neutral-400"
                      />
                    </div>

                    {/* Phones Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-700 mb-1.5 flex items-center gap-1">
                          Téléphone Principal *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="Ex: 0795842592"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-3 py-2.5 text-xs border border-neutral-200 focus:border-black focus:outline-none rounded-none placeholder-neutral-400 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                          Téléphone Alternatif
                        </label>
                        <input
                          type="tel"
                          placeholder="Ex: 0551871207"
                          value={phone2}
                          onChange={(e) => setPhone2(e.target.value)}
                          className="w-full px-3 py-2.5 text-xs border border-neutral-200 focus:border-black focus:outline-none rounded-none placeholder-neutral-400 font-mono"
                        />
                      </div>
                    </div>

                    {/* Wilaya & Commune */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                          Wilaya *
                        </label>
                        <select
                          value={selectedWilayaCode}
                          onChange={(e) => setSelectedWilayaCode(e.target.value)}
                          className="w-full px-3 py-2.5 text-xs border border-neutral-200 focus:border-black focus:outline-none rounded-none bg-white font-medium text-neutral-800"
                        >
                          {ALGERIAN_WILAYAS.map((w) => (
                            <option key={w.code} value={w.code}>
                              {w.code} - {w.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                          Commune / Ville *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Ex: Dely Brahim"
                          value={commune}
                          onChange={(e) => setCommune(e.target.value)}
                          className="w-full px-3 py-2.5 text-xs border border-neutral-200 focus:border-black focus:outline-none rounded-none placeholder-neutral-400"
                        />
                      </div>
                    </div>

                    {/* Delivery Method Selection */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                        Mode de Livraison *
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setDeliveryMethod("home")}
                          className={`p-3 border flex flex-col items-center justify-center gap-1 cursor-pointer transition-all ${
                            deliveryMethod === "home"
                              ? "border-black bg-neutral-50"
                              : "border-neutral-200 hover:border-black"
                          }`}
                        >
                          <span className="text-[11px] font-bold uppercase text-neutral-900 flex items-center gap-1.5">
                            À Domicile
                          </span>
                          <span className="text-[9px] text-neutral-400 font-medium font-sans">
                            {formatPrice(currentWilaya.shippingHome)}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeliveryMethod("stopdesk")}
                          className={`p-3 border flex flex-col items-center justify-center gap-1 cursor-pointer transition-all ${
                            deliveryMethod === "stopdesk"
                              ? "border-black bg-neutral-50"
                              : "border-neutral-200 hover:border-black"
                          }`}
                        >
                          <span className="text-[11px] font-bold uppercase text-neutral-900 flex items-center gap-1.5">
                            Stop Desk (Bureau)
                          </span>
                          <span className="text-[9px] text-neutral-400 font-medium font-sans">
                            {formatPrice(currentWilaya.shippingDesk)}
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Delivery Address (only if Home delivery) */}
                    {deliveryMethod === "home" && (
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                          Adresse Exacte de Livraison *
                        </label>
                        <input
                          type="text"
                          required={deliveryMethod === "home"}
                          placeholder="Ex: Cité 11 décembre, Villa 4, Dely Brahim"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          className="w-full px-3 py-2.5 text-xs border border-neutral-200 focus:border-black focus:outline-none rounded-none placeholder-neutral-400"
                        />
                      </div>
                    )}

                    {/* Notes */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                        Remarques (Optionnel)
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Ex: Appelez avant de venir, ou précisions sur la taille..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full px-3 py-2.5 text-xs border border-neutral-200 focus:border-black focus:outline-none rounded-none placeholder-neutral-400 resize-none"
                      />
                    </div>
                  </form>
                </>
              )}
            </div>

            {/* Receipt Summary and Submit COD Button */}
            {activeItems.length > 0 && (
              <div className="border-t border-neutral-150 px-5 py-6 bg-neutral-50 space-y-4">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-neutral-500 font-medium">
                    <span>Sous-total:</span>
                    <span className="font-semibold font-sans">{formatPrice(itemsSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-500 font-medium">
                    <span className="flex items-center gap-1">
                      <Truck size={13} />
                      Livraison ({currentWilaya.name}):
                    </span>
                    <span className="font-semibold font-sans">{formatPrice(shippingCost)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-900 font-black text-sm pt-2 border-t border-neutral-200">
                    <span>TOTAL À PAYER:</span>
                    <span className="text-base font-sans font-bold">{formatPrice(orderTotal)}</span>
                  </div>
                </div>

                <button
                  onClick={handleSubmitOrder}
                  className="w-full bg-black hover:bg-neutral-950 text-white py-4.5 text-xs font-bold tracking-[0.25em] uppercase transition-all flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg rounded-none cursor-pointer"
                >
                  <CheckCircle2 size={15} className="text-emerald-400 animate-pulse" />
                  <span>Confirmer la commande (COD)</span>
                </button>

                <p className="text-[10px] text-center text-neutral-400 font-semibold uppercase tracking-wider">
                  ⚠️ Aucun paiement en ligne requis. Vous paierez en espèces à la livraison !
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
