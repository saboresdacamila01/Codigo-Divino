'use client';

import Image from 'next/image';
import { motion } from 'motion/react';

export default function WhatIsIncluded() {
  const checkoutLink = "https://pay.hotmart.com/U105557899W?checkoutMode=10";

  const items = [
    {
      title: "170 BOSQUEJOS DEL LIBRO DE JOSUÉ",
      description: "Resúmenes temáticos con enseñanzas, aplicaciones y oraciones que te guiarán por todo el libro de Josué de forma clara y visual.",
      image: "https://assets.zyrosite.com/skGE4RuBh5HDCCai/1754920122-AVLaED2RLRtvoNoe.png"
    },
    {
      title: "30 DÍAS DE ORACIÓN",
      description: "Una guía devocional para fortalecer tu vida de oración durante 30 días, basada en los cinco primeros libros de la Biblia.",
      image: "https://assets.zyrosite.com/skGE4RuBh5HDCCai/1754920171-mxBXLxJRznU0EWeB.png"
    },
    {
      title: "GÉNESIS - VERSÍCULO POR VERSÍCULO",
      description: "Estudio profundo, práctico y espiritual de cada versículo del libro de Génesis, con reflexiones y aplicaciones diarias.",
      image: "https://assets.zyrosite.com/skGE4RuBh5HDCCai/1754920422-Awv9xL6n15uK6Kpk.png"
    },
    {
      title: "ÉXODO - VERSÍCULO POR VERSÍCULO",
      description: "Comprensión clara y edificante del mensaje de Éxodo, explicado de forma accesible para todo lector.",
      image: "https://assets.zyrosite.com/skGE4RuBh5HDCCai/1754920998-A85VW6bO0GF1zXo3.png"
    },
    {
      title: "LEVÍTICO - VERSÍCULO POR VERSÍCULO",
      description: "Guía espiritual para entender el propósito de las leyes, ofrendas y enseñanzas de Levítico, aplicadas a la vida moderna.",
      image: "https://assets.zyrosite.com/skGE4RuBh5HDCCai/1754921657-mnlJD7MLKVf1oD47.png"
    }
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 font-bold mb-4 uppercase">
            ¿Qué incluye <span className="text-[#FFD700] drop-shadow-sm font-black">CÓDIGO DIVINO</span>?
          </h2>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
            Recibirás una biblioteca espiritual completa, compuesta por estudios visuales, devocionales y explicaciones versículo por versículo de los principales libros de la Biblia:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {items.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-900 border border-zinc-800 group rounded-2xl overflow-hidden shadow-xl hover:shadow-[0_0_30px_rgba(112,79,38,0.3)] transition-all"
            >
              <div className="relative h-72 w-full bg-zinc-800 p-4">
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                  <Image 
                    src="https://assets.zyrosite.com/mv0J6lreP1hM886K/pergament-papier-hintergrund-textur-16442127221im-YZ9jqabgOjt55JG5.jpg"
                    alt="Internal Texture"
                    fill
                    className="object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="relative h-full w-full">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="p-6 text-center space-y-3">
                <h3 className="text-[#FFD700] font-sans font-bold text-lg uppercase tracking-tight leading-tight min-h-[3rem] flex items-center justify-center">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <a
            href={checkoutLink}
            className="group relative inline-flex items-center justify-center bg-[#2F5233] hover:bg-[#704F26] text-white font-black py-5 px-12 rounded-full transition-all duration-500 transform hover:scale-105 shadow-xl text-xl uppercase tracking-tighter overflow-hidden"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shine_3s_infinite]" />
            <span className="relative">QUIERO COMPRENDER LA BIBLIA</span>
          </a>
        </div>
      </div>
    </section>
  );
}
