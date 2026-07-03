import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

interface HeroProps {
  onShopClick: () => void;
}

export default function Hero({ onShopClick }: HeroProps) {
  return (
    <section className="relative bg-white overflow-hidden" id="home">
      {/* Visual Accent Layer */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-neutral-50 hidden lg:block -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content Block (Left) */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-neutral-100 text-neutral-800 text-[10px] font-bold tracking-[0.2em] uppercase w-fit rounded-full mb-6 sm:mb-8"
            >
              <Sparkles size={11} className="text-black" />
              <span>Collection Hiver / Printemps 2026</span>
            </motion.div>

            {/* Display Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-900 leading-[1.1] tracking-tight mb-6"
            >
              L'ÉLÉGANCE DU <span className="block text-neutral-400 font-normal italic font-serif">Minimalisme</span>
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="text-neutral-500 text-sm sm:text-base leading-relaxed tracking-wide mb-8 sm:mb-10 max-w-lg"
            >
              Découvrez la nouvelle ligne de prêt-à-porter de luxe <b>TORRES</b>. Des vestes sur mesure, des tricots en maille lourde et des silhouettes contemporaines façonnées avec des matières nobles pour l’homme et la femme moderne à Alger.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-4 sm:items-center"
            >
              <button
                onClick={onShopClick}
                className="group relative bg-black text-white text-xs font-bold tracking-[0.2em] uppercase py-4.5 px-8 rounded-none overflow-hidden transition-all duration-300 hover:bg-neutral-900 focus:outline-none flex items-center justify-center gap-3 shadow-md hover:shadow-lg cursor-pointer"
              >
                <span>Découvrir la Collection</span>
                <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById("contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-transparent border border-neutral-300 text-neutral-800 hover:text-black hover:border-black text-xs font-bold tracking-[0.2em] uppercase py-4.5 px-8 rounded-none transition-all duration-300 text-center cursor-pointer"
              >
                Visiter Notre Boutique
              </button>
            </motion.div>
          </div>

          {/* Hero Visual Image (Right) */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative aspect-square sm:aspect-[4/5] lg:aspect-[3/4] w-full bg-neutral-100 overflow-hidden shadow-2xl"
            >
              {/* Main Image */}
              <img
                src="/hero image.jpg"
                alt="Torres Luxury Haute Couture Collection"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />

              {/* Text Badge Over Image */}
              <div className="absolute bottom-6 left-6 bg-white p-4 max-w-[240px] shadow-lg hidden sm:block">
                <span className="text-[8px] font-bold tracking-[0.2em] text-neutral-400 uppercase block mb-1">Lookbook Vedette</span>
                <p className="text-xs font-serif font-bold text-neutral-900 mb-1 leading-tight">
                  Baskets On Cloud & Ensemble d'Été
                </p>
                <button
                  onClick={onShopClick}
                  className="text-[9px] font-bold tracking-[0.15em] uppercase text-black hover:text-neutral-500 transition-colors flex items-center gap-1 mt-2"
                >
                  Voir l'article <ArrowRight size={10} />
                </button>
              </div>

              {/* Overlay Frame Decoration */}
              <div className="absolute inset-4 border border-white/20 pointer-events-none" />
            </motion.div>

            {/* Backplane Accent Dots/Shape */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-neutral-100 -z-20 hidden lg:block" />
          </div>

        </div>
      </div>
    </section>
  );
}
