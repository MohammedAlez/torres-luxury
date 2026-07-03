import { TESTIMONIALS } from "../data/products";
import { Star, MessageSquareQuote } from "lucide-react";
import { motion } from "motion/react";

export default function Testimonials() {
  return (
    <section className="bg-neutral-50 py-16 sm:py-24 border-t border-b border-neutral-100" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[10px] font-bold tracking-[0.3em] text-neutral-400 uppercase mb-3 block"
          >
            Avis de nos Clients
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight"
          >
            CE QU'ILS DISENT DE <span className="text-neutral-400 font-serif italic font-normal">Torres</span>
          </motion.h2>
          
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-16 h-0.5 bg-black mx-auto mt-4 origin-center"
          />
        </div>

        {/* Testimonials Grid (Asymmetric layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {TESTIMONIALS.map((test, idx) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white border border-neutral-150 p-6 flex flex-col justify-between shadow-xs hover:shadow-md hover:border-black transition-all duration-300 relative group"
            >
              {/* Quote icon accent */}
              <div className="absolute top-4 right-4 text-neutral-100 group-hover:text-neutral-200 transition-colors">
                <MessageSquareQuote size={32} />
              </div>

              <div>
                {/* Star rating */}
                <div className="flex gap-0.5 mb-4 relative z-10">
                  {Array.from({ length: test.rating }).map((_, starIdx) => (
                    <Star key={starIdx} size={12} fill="black" stroke="black" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed mb-6 font-medium text-left italic relative z-10">
                  "{test.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="border-t border-neutral-100 pt-4 flex flex-col text-left">
                <span className="text-xs font-bold text-neutral-900 uppercase tracking-wider">
                  {test.name}
                </span>
                <span className="text-[10px] text-neutral-400 font-semibold tracking-wide uppercase mt-0.5">
                  {test.location}
                </span>
                <span className="text-[9px] text-neutral-300 font-medium font-sans mt-2">
                  {test.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Visual Callout Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-neutral-900 text-white p-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left border border-neutral-800"
        >
          <div className="md:col-span-2 space-y-1">
            <h3 className="font-serif text-lg sm:text-xl font-bold tracking-wide">
              VOUS AUSSI, PARTAGEZ VOTRE LOOK TORRES !
            </h3>
            <p className="text-[11px] text-neutral-400 uppercase tracking-widest leading-relaxed">
              Taguez <b>@torres.luxury</b> sur Instagram ou envoyez vos photos pour être mis en avant.
            </p>
          </div>
          <div className="flex justify-center md:justify-end">
            <a
              href="https://www.instagram.com/torres.luxury/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black text-xs font-bold tracking-widest uppercase px-6 py-4 hover:bg-neutral-200 transition-colors inline-block whitespace-nowrap"
            >
              Suivre sur Instagram
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
