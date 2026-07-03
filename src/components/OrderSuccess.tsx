import { Check, Copy, ExternalLink, RefreshCw, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { OrderInfo, CartItem } from "../types";
import { motion } from "motion/react";

interface OrderSuccessProps {
  orderInfo: OrderInfo;
  orderedItems: { product: any; quantity: number; selectedSize: string; selectedColor: string }[];
  shippingCost: number;
  totalCost: number;
  orderId: string;
  onClose: () => void;
}

export default function OrderSuccess({
  orderInfo,
  orderedItems,
  shippingCost,
  totalCost,
  orderId,
  onClose,
}: OrderSuccessProps) {
  const [copied, setCopied] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-DZ").format(price) + " DA";
  };

  // Generate a professional receipt text to be copied or sent over WhatsApp
  const generateReceiptText = () => {
    let itemsText = orderedItems
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.product.name} (Taille: ${item.selectedSize}, Couleur: ${item.selectedColor}) x${item.quantity} - ${formatPrice(
            item.product.price * item.quantity
          )}`
      )
      .join("\n");

    return `*COMMANDE TORRES LUXURY #${orderId}*\n\n` +
      `*Client:* ${orderInfo.fullName}\n` +
      `*Téléphone:* ${orderInfo.phone}\n` +
      `${orderInfo.phone2 ? `*Téléphone 2:* ${orderInfo.phone2}\n` : ""}` +
      `*Wilaya:* ${orderInfo.wilaya}\n` +
      `*Commune:* ${orderInfo.commune}\n` +
      `*Adresse:* ${orderInfo.address}\n` +
      `*Livraison:* ${orderInfo.deliveryMethod === "home" ? "À Domicile" : "Stop Desk (Bureau)"}\n\n` +
      `*Articles:* \n${itemsText}\n\n` +
      `*Frais de livraison:* ${formatPrice(shippingCost)}\n` +
      `*TOTAL À PAYER:* ${formatPrice(totalCost)}\n\n` +
      `⚠️ Paiement Cash on Delivery. Merci pour votre confiance ! 🎩✨`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateReceiptText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendWhatsApp = () => {
    const text = encodeURIComponent(generateReceiptText());
    // Open WhatsApp with Torres official phone number
    const whatsappUrl = `https://wa.me/213795842592?text=${text}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="bg-white max-w-2xl w-full p-6 sm:p-8 text-center relative border border-neutral-100 shadow-2xl"
      >
        {/* Animated Checkmark Circle */}
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100 mb-6 shadow-sm">
          <Check className="h-8 w-8 text-emerald-600 animate-bounce" />
        </div>

        {/* Heading */}
        <h2 className="font-serif text-2xl sm:text-3xl font-black tracking-wide text-neutral-900 mb-2 uppercase">
          Commande Enregistrée !
        </h2>
        <p className="text-xs text-neutral-400 font-bold tracking-widest uppercase mb-6">
          Référence de commande: <span className="text-black font-mono font-extrabold">#{orderId}</span>
        </p>

        {/* Congrats text */}
        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-6 max-w-md mx-auto">
          Merci pour votre achat chez <b>TORRES LUXURY</b>. Notre équipe commerciale va vous contacter par téléphone sous peu au <b>{orderInfo.phone}</b> pour valider l'expédition de votre colis.
        </p>

        {/* Invoice Grid Details */}
        <div className="bg-neutral-50 p-4 sm:p-6 text-left space-y-4 border border-neutral-150 mb-6 text-xs max-h-64 overflow-y-auto">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 border-b border-neutral-200 pb-2">
            Récapitulatif de Livraison
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-neutral-700">
            <div>
              <span className="font-bold text-neutral-400 uppercase text-[9px] block">Client</span>
              <p className="font-semibold text-neutral-900">{orderInfo.fullName}</p>
            </div>
            <div>
              <span className="font-bold text-neutral-400 uppercase text-[9px] block">Téléphone</span>
              <p className="font-mono font-semibold text-neutral-900">{orderInfo.phone}</p>
            </div>
            <div>
              <span className="font-bold text-neutral-400 uppercase text-[9px] block">Destination</span>
              <p className="font-semibold text-neutral-900">{orderInfo.commune}, {orderInfo.wilaya}</p>
            </div>
            <div>
              <span className="font-bold text-neutral-400 uppercase text-[9px] block">Livraison</span>
              <p className="font-semibold text-neutral-900">
                {orderInfo.deliveryMethod === "home" ? "À domicile" : "Stop Desk (Bureau)"}
              </p>
            </div>
          </div>

          <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 border-b border-neutral-200 pb-2 pt-2">
            Articles Commandés
          </h3>
          <div className="divide-y divide-neutral-150 text-neutral-700">
            {orderedItems.map((item, idx) => (
              <div key={idx} className="py-2 flex justify-between items-center font-medium">
                <div>
                  <p className="font-bold text-neutral-900">{item.product.name}</p>
                  <p className="text-[10px] text-neutral-400 uppercase">
                    Taille: {item.selectedSize} • Couleur: {item.selectedColor}
                  </p>
                </div>
                <span className="font-mono font-bold text-neutral-900">
                  {item.quantity}x {formatPrice(item.product.price)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-neutral-200 flex flex-col gap-1.5 text-neutral-800">
            <div className="flex justify-between font-medium">
              <span>Frais d'expédition:</span>
              <span className="font-semibold font-sans">{formatPrice(shippingCost)}</span>
            </div>
            <div className="flex justify-between text-neutral-950 font-black text-sm pt-1">
              <span>TOTAL À PAYER:</span>
              <span className="font-bold font-sans">{formatPrice(totalCost)}</span>
            </div>
          </div>
        </div>

        {/* Action Button Controls */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Action WhatsApp Integration (Extremely effective in Algiers) */}
          <button
            onClick={handleSendWhatsApp}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-4 px-4 text-xs font-bold tracking-widest uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          >
            <ExternalLink size={14} />
            <span>Envoyer sur WhatsApp (Confirmer)</span>
          </button>

          {/* Copy Receipt Button */}
          <button
            onClick={handleCopy}
            className="border border-neutral-300 text-neutral-700 hover:bg-neutral-50 py-4 px-6 text-xs font-bold tracking-widest uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            {copied ? (
              <>
                <Check size={14} className="text-green-600" />
                <span>Copié !</span>
              </>
            ) : (
              <>
                <Copy size={14} />
                <span>Copier le ticket</span>
              </>
            )}
          </button>
        </div>

        <button
          onClick={onClose}
          className="mt-6 text-[10px] font-bold tracking-widest uppercase text-neutral-400 hover:text-black transition-colors underline underline-offset-4 block mx-auto cursor-pointer"
        >
          Retourner à l'accueil
        </button>
      </motion.div>
    </div>
  );
}
