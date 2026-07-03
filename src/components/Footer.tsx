import { Instagram, Phone, MapPin, Clock, ShieldCheck, Mail } from "lucide-react";
import { motion } from "motion/react";

interface FooterProps {
  scrollToSection: (id: string) => void;
  setActiveCategory: (category: string) => void;
}

export default function Footer({ scrollToSection, setActiveCategory }: FooterProps) {
  const handleLogoClick = () => {
    scrollToSection("home");
  };

  const handleCollectionsClick = () => {
    scrollToSection("products");
    setActiveCategory("all");
  };

  return (
    <footer className="bg-black text-white py-16 border-t border-neutral-900" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section: Brand Logo & Short Bio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-neutral-900 items-start">
          
          {/* Logo & Bio Column */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <button
              onClick={handleLogoClick}
              className="flex flex-col items-start focus:outline-none group cursor-pointer text-left"
            >
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-[0.25em] text-white">
                TORRES
              </h2>
              <span className="text-[10px] font-bold tracking-[0.6em] text-neutral-400 uppercase -mt-1 pr-[-0.6em] group-hover:text-white transition-colors duration-300">
                luxury
              </span>
            </button>
            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-sm tracking-wide">
              Boutique de vêtements haut de gamme et prêt-à-porter de luxe pour homme et femme moderne à Alger. La référence de la mode minimaliste et contemporaine en Algérie. 🎩✨
            </p>
            {/* Instagram Tagline */}
            <div className="inline-flex items-center gap-2 bg-neutral-900 px-4 py-2 border border-neutral-800 rounded-none text-xs text-neutral-300">
              <Instagram size={14} className="text-white" />
              <span>@torres.luxury • 8,300+ followers</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-white pb-2 border-b border-neutral-900">
              PLAN DU SITE
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li>
                <button
                  onClick={handleLogoClick}
                  className="hover:text-white transition-colors duration-200 uppercase tracking-widest font-semibold text-[10px]"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button
                  onClick={handleCollectionsClick}
                  className="hover:text-white transition-colors duration-200 uppercase tracking-widest font-semibold text-[10px]"
                >
                  Nos Articles
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("testimonials")}
                  className="hover:text-white transition-colors duration-200 uppercase tracking-widest font-semibold text-[10px]"
                >
                  Avis Clients
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="hover:text-white transition-colors duration-200 uppercase tracking-widest font-semibold text-[10px]"
                >
                  Contact & Boutique
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-5 text-left">
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-white pb-2 border-b border-neutral-900">
              BOUTIQUE DELY BRAHIM
            </h4>
            <div className="space-y-4 text-xs text-neutral-400 leading-relaxed">
              {/* Address */}
              <div className="flex gap-3 items-start">
                <MapPin size={16} className="text-white mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-bold text-white block mb-0.5">Adresse Officielle :</span>
                  <span>11 décembre Dely Brahim, Alger, Algérie 🇩🇿</span>
                </div>
              </div>

              {/* Call support */}
              <div className="flex gap-3 items-start">
                <Phone size={16} className="text-white mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-bold text-white block mb-0.5">Assistance par Téléphone :</span>
                  <div className="flex flex-col sm:flex-row sm:gap-4 font-semibold font-sans">
                    <a href="tel:0795842592" className="hover:text-white text-neutral-300 transition-colors">
                      0795842592
                    </a>
                    <span className="hidden sm:inline text-neutral-700">|</span>
                    <a href="tel:0551871207" className="hover:text-white text-neutral-300 transition-colors">
                      0551871207
                    </a>
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex gap-3 items-start">
                <Clock size={16} className="text-white mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-bold text-white block mb-0.5">Heures d'Ouverture :</span>
                  <span>Tous les jours de 10:00 à 21:00 (Vendredi : Fermé le matin)</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Section: Copyrights & Trust badges */}
        <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-neutral-500">
          <div className="text-center md:text-left">
            <p>© 2026 TORRES LUXURY. Tous droits réservés.</p>
            <p className="text-[10px] text-neutral-600 mt-1 uppercase tracking-widest font-mono">
              Designed for Algerian Fashion Connoisseurs
            </p>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-neutral-400">
              <ShieldCheck size={14} className="text-white" />
              <span className="uppercase tracking-widest text-[9px] font-bold">Produits Certifiés Authentiques</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
