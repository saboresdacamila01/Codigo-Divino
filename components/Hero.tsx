'use client';

import Image from 'next/image';
import { motion } from 'motion/react';

export default function Hero() {
  const checkoutLink = "https://pay.hotmart.com/U105557899W?checkoutMode=10";

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-16 pb-20 px-4">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://assets.zyrosite.com/mv0J6lreP1hM886K/teste-wp-dWxO7M149zSxqZ4n.webp"
          alt="Background"
          fill
          priority
          className="object-cover brightness-50"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-4xl w-full text-center space-y-6">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[#FFD700] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] font-serif text-4xl md:text-7xl font-extrabold tracking-widest uppercase"
        >
          CÓDIGO DIVINO
        </motion.h1>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white drop-shadow-[0_1px_2px_rgba(0,0,0,1)] font-sans text-xl md:text-3xl font-bold uppercase leading-tight"
        >
          COMPRENDE LA BIBLIA DE PRINCIPIO A FIN CON CLARIDAD, PROFUNDIDAD Y PODER ESPIRITUAL
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative w-full aspect-[16/9] max-w-2xl mx-auto my-8 drop-shadow-2xl"
        >
          <Image
            src="https://assets.zyrosite.com/skGE4RuBh5HDCCai/mockup-ca3digo-divino-copiar-mv0JOxgVJxsM0wXR.webp"
            alt="Código Divino Mockup"
            fill
            className="object-contain"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-white drop-shadow-[0_1px_2px_rgba(0,0,0,1)] text-lg md:text-2xl font-medium max-w-3xl mx-auto"
        >
          Un estudio visual y didáctico que revela los misterios y enseñanzas de toda la Biblia de una manera clara, organizada y accesible para todos.
        </motion.p>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a
            href={checkoutLink}
            className="group relative inline-flex items-center justify-center bg-[#2F5233] hover:bg-[#704F26] text-white font-black py-6 px-16 rounded-full transition-all duration-500 transform hover:scale-110 shadow-2xl text-2xl uppercase tracking-tighter overflow-hidden"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shine_3s_infinite]" />
            <span className="relative">QUIERO COMPRENDER LA BIBLIA</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
