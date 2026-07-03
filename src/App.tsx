import { useState, useEffect } from "react";
import { Product, CartItem, OrderInfo } from "./types";
import { PRODUCTS, CATEGORIES } from "./data/products";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import ProductDetail from "./components/ProductDetail";
import CartDrawer from "./components/CartDrawer";
import OrderSuccess from "./components/OrderSuccess";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import { ShoppingBag, ChevronRight, X, Sparkles, Filter, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  // --- Persistent Local Cart State ---
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("torres_cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("torres_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // --- UI Interactivity States ---
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [directBuyItem, setDirectBuyItem] = useState<{ product: Product; size: string; color: string; quantity: number } | null>(null);
  const [placedOrder, setPlacedOrder] = useState<{ orderId: string; orderInfo: OrderInfo; items: any[]; shipping: number; total: number } | null>(null);

  // --- Quick Toast Notifications ---
  const [toasts, setToasts] = useState<{ id: string; message: string; type?: "success" | "info" }[]>([]);

  const addToast = (message: string, type: "success" | "info" = "success") => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // --- Scroll Actions Helper ---
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // --- Cart operations ---
  const handleAddToBag = (product: Product, size: string, color: string, quantity: number) => {
    setCartItems((prev) => {
      // Find matching item in cart
      const idx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor === color
      );

      if (idx > -1) {
        const copy = [...prev];
        copy[idx].quantity += quantity;
        return copy;
      } else {
        return [...prev, { product, selectedSize: size, selectedColor: color, quantity }];
      }
    });

    addToast(`Ajouté au panier: ${product.name} (${size} • ${color}) x${quantity}`);
    setSelectedProduct(null); // Close details modal
  };

  const handleUpdateCartQuantity = (index: number, quantity: number) => {
    setCartItems((prev) => {
      const copy = [...prev];
      copy[index].quantity = quantity;
      return copy;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    const removedItem = cartItems[index];
    setCartItems((prev) => prev.filter((_, idx) => idx !== index));
    addToast(`Retiré : ${removedItem.product.name}`, "info");
  };

  // --- Immediate Buy-Now Trigger ---
  const handleDirectBuy = (product: Product, size: string, color: string, quantity: number) => {
    setDirectBuyItem({ product, size, color, quantity });
    setSelectedProduct(null); // Close detail modal
    setIsCartOpen(true); // Open checkout drawer
  };

  // --- Checkout Processing ---
  const handlePlaceOrder = (orderInfo: OrderInfo, shippingCost: number, totalCost: number) => {
    // Generate order receipt info
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderId = `TR-${randomSuffix}`;

    const orderedItems = directBuyItem
      ? [
          {
            product: directBuyItem.product,
            quantity: directBuyItem.quantity,
            selectedSize: directBuyItem.size,
            selectedColor: directBuyItem.color,
          },
        ]
      : cartItems;

    setPlacedOrder({
      orderId,
      orderInfo,
      items: orderedItems,
      shipping: shippingCost,
      total: totalCost,
    });

    // Clear cart if ordered from cart
    if (!directBuyItem) {
      setCartItems([]);
    }

    // Reset direct buy state and close cart drawer
    setDirectBuyItem(null);
    setIsCartOpen(false);
  };

  // --- Filter Products Catalog ---
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900 selection:bg-neutral-900 selection:text-white antialiased flex flex-col justify-between">
      {/* Dynamic Toast Notifications Stack */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: -30, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: -30, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="bg-black text-white px-4.5 py-4 flex items-center justify-between shadow-xl border border-neutral-800 pointer-events-auto rounded-none"
            >
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-left leading-snug">
                  {toast.message}
                </span>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-neutral-400 hover:text-white p-1 ml-4 focus:outline-none cursor-pointer"
              >
                <X size={12} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Main Header navigation */}
      <Header
        cartItemsCount={cartItems.reduce((acc, curr) => acc + curr.quantity, 0)}
        onCartClick={() => {
          setDirectBuyItem(null); // Clear any direct buy state
          setIsCartOpen(true);
        }}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        scrollToSection={scrollToSection}
      />

      {/* Main Container Stage */}
      <main className="flex-grow">
        
        {/* Hero Section */}
        <Hero onShopClick={() => scrollToSection("products")} />

        {/* Collections Catalog Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24" id="products">
          
          {/* Header & Horizontal Scrollable Category Bar */}
          <div className="flex flex-col gap-8 md:gap-10 border-b border-neutral-150 pb-8 mb-12 text-left">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold tracking-[0.3em] text-neutral-400 uppercase mb-2 block">
                  Vestiaire Contemporain
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
                  NOS ARTICLES DE LUXE
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-neutral-500 max-w-sm font-medium tracking-wide">
                Découvrez des tricots lourds, des pardessus doublés et des ensembles urbains pensés à Dely Brahim.
              </p>
            </div>

            {/* Premium Sticky/Slide Category Bar (Matches reference style) */}
            <div className="flex items-center justify-between flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 sm:pb-0 w-full md:w-auto -mx-4 px-4 sm:mx-0 sm:px-0">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setSearchTerm(""); // clear search on category switch
                    }}
                    className={`px-5 py-3 text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase transition-all duration-300 relative border flex-shrink-0 cursor-pointer ${
                      activeCategory === cat.id
                        ? "border-black bg-black text-white shadow-sm"
                        : "border-neutral-200 bg-white text-neutral-800 hover:border-black"
                    }`}
                  >
                    <span>{cat.id === "all" ? cat.name : cat.name}</span>
                    {activeCategory === cat.id && (
                      <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-black hidden md:block" />
                    )}
                  </button>
                ))}
              </div>

              {/* Status Filter Indicator */}
              <div className="hidden lg:flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-neutral-400">
                <Filter size={12} className="text-black" />
                <span>Affichage de {filteredProducts.length} articles</span>
              </div>
            </div>
          </div>

          {/* Active Search/Category tags indicator */}
          {(searchTerm || activeCategory !== "all") && (
            <div className="flex flex-wrap items-center gap-2.5 mb-8 text-xs font-medium text-left">
              <span className="text-neutral-400 font-semibold tracking-wider uppercase text-[10px]">
                Filtres actifs :
              </span>
              {activeCategory !== "all" && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-100 border border-neutral-200 text-neutral-800 font-bold tracking-wider uppercase text-[9px]">
                  Catégorie: {CATEGORIES.find((c) => c.id === activeCategory)?.name}
                  <button onClick={() => setActiveCategory("all")} className="p-0.5 hover:text-black cursor-pointer">
                    <X size={10} />
                  </button>
                </span>
              )}
              {searchTerm && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-100 border border-neutral-200 text-neutral-800 font-bold tracking-wider uppercase text-[9px]">
                  Recherche: "{searchTerm}"
                  <button onClick={() => setSearchTerm("")} className="p-0.5 hover:text-black cursor-pointer">
                    <X size={10} />
                  </button>
                </span>
              )}
              <button
                onClick={() => {
                  setActiveCategory("all");
                  setSearchTerm("");
                }}
                className="text-[10px] font-bold text-neutral-400 hover:text-black tracking-widest uppercase underline underline-offset-2 ml-2 cursor-pointer"
              >
                Tout réinitialiser
              </button>
            </div>
          )}

          {/* Products Grid Layout */}
          {filteredProducts.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 sm:gap-y-16"
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={(p) => setSelectedProduct(p)}
                  onQuickAdd={(p) => handleAddToBag(p, p.sizes[0] || "M", p.colors[0]?.name || "Noir", 1)}
                />
              ))}
            </motion.div>
          ) : (
            /* Pristine empty search layout */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 text-center flex flex-col items-center justify-center space-y-4 max-w-sm mx-auto"
            >
              <div className="w-14 h-14 bg-neutral-100 rounded-full flex items-center justify-center text-neutral-400">
                <ShoppingBag size={24} />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-850">
                Aucun vêtement trouvé
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Aucun article ne correspond à votre recherche "{searchTerm || activeCategory}". Essayez un autre mot-clé ou réinitialisez les filtres.
              </p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setActiveCategory("all");
                }}
                className="bg-black text-white px-5 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                Voir toute la collection
              </button>
            </motion.div>
          )}
        </section>

        {/* Fashion Testimonials Section */}
        <Testimonials />

        {/* Localized Trust Badges Banner Section */}
        <section className="bg-neutral-50 border-t border-b border-neutral-150 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 text-center divide-y md:divide-y-0 md:divide-x divide-neutral-200">
              <div className="flex flex-col items-center justify-center py-4 md:py-2">
                <span className="block text-3xl sm:text-4xl font-extrabold font-serif text-black tracking-tight mb-2">100%</span>
                <span className="text-[10px] sm:text-xs text-neutral-400 font-bold uppercase tracking-[0.25em]">Matières Nobles</span>
              </div>
              <div className="flex flex-col items-center justify-center py-4 md:py-2">
                <span className="block text-3xl sm:text-4xl font-extrabold font-serif text-black tracking-tight mb-2">58</span>
                <span className="text-[10px] sm:text-xs text-neutral-400 font-bold uppercase tracking-[0.25em]">Wilayas Livraison</span>
              </div>
              <div className="flex flex-col items-center justify-center py-4 md:py-2">
                <span className="block text-3xl sm:text-4xl font-extrabold font-serif text-black tracking-tight mb-2">COD</span>
                <span className="text-[10px] sm:text-xs text-neutral-400 font-bold uppercase tracking-[0.25em]">Paiement Reçu</span>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Elegant Boutique Footer Address card */}
      <Footer scrollToSection={scrollToSection} setActiveCategory={setActiveCategory} />

      {/* Sliding Bag Drawer Panel */}
      <AnimatePresence>
        {isCartOpen && (
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => {
              setIsCartOpen(false);
              setDirectBuyItem(null);
            }}
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onPlaceOrder={handlePlaceOrder}
            forceDirectProduct={directBuyItem}
          />
        )}
      </AnimatePresence>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToBag={handleAddToBag}
            onQuickOrder={handleDirectBuy}
          />
        )}
      </AnimatePresence>

      {/* Order Placement Success Overlay */}
      <AnimatePresence>
        {placedOrder && (
          <OrderSuccess
            orderId={placedOrder.orderId}
            orderInfo={placedOrder.orderInfo}
            orderedItems={placedOrder.items}
            shippingCost={placedOrder.shipping}
            totalCost={placedOrder.total}
            onClose={() => setPlacedOrder(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
