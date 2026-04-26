'use client';

import { Check } from 'lucide-react';
import { motion } from 'motion/react';

export default function ForYou() {
  const checkoutLink = "https://pay.hotmart.com/U105557899W?checkoutMode=10";

  const benefits = [
    "Quieres comprender verdaderamente cada capítulo y versículo de la Biblia.",
    "Quieres enseñar a otros de manera didáctica y espiritual.",
    "Buscas una forma visual y práctica de memorizar historias y enseñanzas.",
    "Deseas aprender sobre la vida y enseñanzas de Jesús de forma clara.",
    "Te sientes frustrado al leer la Biblia sin entender su mensaje profundo."
  ];

  return (
    <section className="relative py-20 px-4 bg-parchment overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 font-bold mb-4 uppercase tracking-tighter">
            ¿Qué es <span className="text-[#FFD700] drop-shadow-sm font-black">CÓDIGO DIVINO</span>?
          </h2>
          <p className="text-lg md:text-xl text-gray-800 leading-relaxed max-w-3xl mx-auto">
            Es un material exclusivo que te lleva a través de toda la historia de la Biblia con bosquejos visuales, ilustraciones impactantes y explicaciones claras, diseñadas para ayudarte a entender y aplicar la Palabra de Dios como nunca antes.
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8 md:p-12 shadow-xl border border-gray-200/50">
          <h3 className="font-sans text-xl md:text-2xl font-bold text-gray-900 mb-8">
            Este material es para ti si:
          </h3>
          <ul className="space-y-6">
            {benefits.map((benefit, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="mt-1 bg-blue-500 rounded-full p-1 shrink-0">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg md:text-xl text-gray-800">{benefit}</span>
              </motion.li>
            ))}
          </ul>

          <div className="mt-12 text-center">
            <a
              href={checkoutLink}
              className="group relative inline-flex items-center justify-center bg-[#2F5233] hover:bg-[#704F26] text-white font-black py-5 px-12 rounded-full transition-all duration-500 transform hover:scale-105 shadow-xl text-xl md:text-2xl uppercase tracking-tighter overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shine_3s_infinite]" />
              <span className="relative">SI, QUIERO</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
