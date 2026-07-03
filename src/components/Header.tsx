import { useState } from "react";
import { ShoppingBag, Instagram, Phone, Menu, X, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  scrollToSection: (id: string) => void;
}

export default function Header({
  cartItemsCount,
  onCartClick,
  activeCategory,
  setActiveCategory,
  searchTerm,
  setSearchTerm,
  scrollToSection,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationLinks = [
    { name: "Accueil", id: "home" },
    { name: "Collections", id: "products" },
    { name: "Avis Clients", id: "testimonials" },
    { name: "Contact & Boutique", id: "contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-neutral-100">
      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 sm:h-24 flex items-center justify-between">
        {/* Left Side: Navigation Links (Desktop) */}
        <nav className="hidden lg:flex space-x-8 text-xs font-semibold tracking-widest uppercase text-neutral-800">
          {navigationLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                scrollToSection(link.id);
                if (link.id === "products") setActiveCategory("all");
              }}
              className="hover:text-black hover:tracking-[0.15em] transition-all duration-300 relative py-1 group cursor-pointer"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></span>
            </button>
          ))}
        </nav>

        {/* Left Side: Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="lg:hidden p-2 text-neutral-900 hover:text-black transition-colors focus:outline-none"
          id="mobile-menu-btn"
          aria-label="Ouvrir le menu"
        >
          <Menu size={24} />
        </button>

        {/* Center: Brand Logo */}
        <div className="flex flex-col items-center select-none text-center justify-center">
          <button
            onClick={() => scrollToSection("home")}
            className="flex flex-col items-center justify-center cursor-pointer focus:outline-none group"
          >
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-[0.25em] text-neutral-900 group-hover:scale-102 transition-transform duration-300">
              TORRES
            </h1>
            <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.6em] text-neutral-500 uppercase -mt-1 sm:-mt-1.5 pr-[-0.6em] group-hover:text-black transition-colors duration-300">
              luxury
            </span>
          </button>
        </div>

        {/* Right Side: Search Input, Instagram Link, Shopping Cart */}
        <div className="flex items-center space-x-3 sm:space-x-5">
          {/* Quick Search (Desktop) */}
          <div className="hidden md:relative md:block">
            <input
              type="text"
              placeholder="Rechercher un vêtement..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-44 lg:w-56 px-4 py-2 text-xs bg-neutral-50 border border-neutral-200 focus:border-black focus:bg-white rounded-full transition-all duration-300 focus:outline-none font-medium text-neutral-800 placeholder-neutral-400"
            />
          </div>

          {/* Instagram Button */}
          <a
            href="https://www.instagram.com/torres.luxury/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 text-neutral-700 hover:text-black hover:bg-neutral-100 rounded-full transition-all duration-300"
            title="Suivez-nous sur Instagram"
          >
            <Instagram size={19} />
          </a>

          {/* Cart Icon Button */}
          <button
            onClick={onCartClick}
            className="p-2.5 text-neutral-900 hover:text-black hover:bg-neutral-100 rounded-full transition-all duration-300 relative flex items-center justify-center focus:outline-none cursor-pointer"
            id="shopping-cart-btn"
          >
            <ShoppingBag size={19} />
            <AnimatePresence>
              {cartItemsCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-0.5 -right-0.5 bg-black border border-white text-white text-[9px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center shadow-sm"
                >
                  {cartItemsCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black"
            />

            {/* Menu container */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="fixed inset-y-0 left-0 z-50 w-full max-w-sm bg-white shadow-2xl p-6 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex flex-col">
                    <span className="font-serif text-2xl font-black tracking-[0.2em] text-neutral-900">
                      TORRES
                    </span>
                    <span className="text-[8px] font-bold tracking-[0.5em] text-neutral-400 uppercase -mt-1 pr-[-0.5em]">
                      luxury
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-neutral-900 hover:bg-neutral-100 rounded-full transition-all"
                  >
                    <X size={22} />
                  </button>
                </div>

                {/* Mobile Search */}
                <div className="mb-6">
                  <input
                    type="text"
                    placeholder="Rechercher un vêtement..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-neutral-50 border border-neutral-200 focus:border-black focus:bg-white rounded-lg transition-all focus:outline-none font-medium"
                  />
                </div>

                {/* Nav Links */}
                <nav className="flex flex-col space-y-5 text-sm font-bold tracking-widest uppercase text-neutral-800">
                  {navigationLinks.map((link) => (
                    <button
                      key={link.id}
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        scrollToSection(link.id);
                        if (link.id === "products") setActiveCategory("all");
                      }}
                      className="text-left py-2 border-b border-neutral-100 hover:text-black hover:translate-x-2 transition-all duration-300"
                    >
                      {link.name}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Bottom Info */}
              <div className="border-t border-neutral-100 pt-6 space-y-4">
                <div className="flex items-center gap-3 text-xs text-neutral-600">
                  <MapPin size={16} className="text-black flex-shrink-0" />
                  <span>11 décembre Dely Brahim, Alger 🇩🇿</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-neutral-600">
                  <Phone size={16} className="text-black flex-shrink-0" />
                  <span>0795842592 / 0551871207</span>
                </div>
                <div className="flex gap-4 pt-2">
                  <a
                    href="https://www.instagram.com/torres.luxury/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-black text-white text-center py-3 rounded-lg text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors"
                  >
                    <Instagram size={14} /> Instagram
                  </a>
                  <a
                    href="tel:0795842592"
                    className="flex-1 border border-black text-black text-center py-3 rounded-lg text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-neutral-50 transition-colors"
                  >
                    <Phone size={14} /> Appeler
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
