'use client';

import Image from 'next/image';
import { motion } from 'motion/react';

export default function Bonuses() {
  const bonuses = [
    {
      id: 1,
      title: "Los 10 Mandamientos: Historia y Aplicación Espiritual",
      desc: "Descubre el origen, el significado profundo y cómo aplicar los mandamientos en la vida moderna. Una guía clara y reveladora para vivir según la voluntad de Dios.",
      image: "https://assets.zyrosite.com/skGE4RuBh5HDCCai/1754593755-mePJ4397ZvULDebL.png"
    },
    {
      id: 2,
      title: "Los Milagros de Jesús",
      desc: "Explora cada milagro realizado por el Señor: sanidades, prodigios y señales que siguen impactando vidas. Incluye contexto bíblico, reflexión y lección espiritual.",
      image: "https://assets.zyrosite.com/skGE4RuBh5HDCCai/1754593730-m6Lbn4NRZqUoJ327.png"
    },
    {
      id: 3,
      title: "Historias Bíblicas para toda la familia",
      desc: "Una colección visual y resumida de las historias más poderosas del Antiguo y Nuevo Testamento, ideal para enseñar a niños y adultos en casa o en la iglesia.",
      image: "https://assets.zyrosite.com/skGE4RuBh5HDCCai/1754593687-dJobMGvyM8TbRGP6.png"
    },
    {
      id: 4,
      title: "Devocionales de Poder: 30 días para profundizar tu fe",
      desc: "Una serie de devocionales con reflexiones, versículos clave y oraciones para fortalecer tu conexión diaria con Dios.",
      image: "https://assets.zyrosite.com/skGE4RuBh5HDCCai/1754593781-m5KnqWzo1ltzlGw0.png"
    },
    {
      id: 5,
      title: "Manual de Interpretación Bíblica para Principiantes",
      desc: "Una guía clara y práctica que te enseñará cómo interpretar correctamente los textos bíblicos, evitar errores comunes y aplicar los principios de hermenéutica de forma sencilla.",
      image: "https://assets.zyrosite.com/skGE4RuBh5HDCCai/1754593871-Y4LvzE71PnUOvDn5.png"
    }
  ];

  const checkoutLink = "https://pay.hotmart.com/U105557899W?checkoutMode=10";

  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-serif text-3xl md:text-5xl font-medium uppercase leading-tight">
            ¡BONOS EXCLUSIVOS POR <span className="text-gold font-bold">TIEMPO LIMITADO</span>!
          </h2>
          <p className="text-lg md:text-xl text-gray-700">
            Al adquirir <span className="font-bold">CÓDIGO DIVINO</span> hoy, <span className="font-bold text-gray-900 underline">recibirás totalmente GRATIS estos 5 regalos exclusivos</span> que complementarán tu estudio y crecimiento espiritual:
          </p>
        </div>

        <div className="space-y-12">
          {bonuses.map((bonus, index) => (
            <motion.div 
              key={bonus.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-gray-50 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 shadow-sm border border-gray-100"
            >
              <div className="w-full md:w-1/3 aspect-[3/4] relative rounded-xl overflow-hidden shadow-lg">
                <Image
                  src={bonus.image}
                  alt={bonus.title}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="w-full md:w-2/3 space-y-4">
                <div className="text-sm font-bold bg-gray-200 inline-block px-3 py-1 rounded text-gray-600 uppercase">
                  🎁 BONO {bonus.id}
                </div>
                <h3 className="font-sans text-xl md:text-2xl font-bold text-gray-900 leading-tight">
                  {bonus.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {bonus.desc}
                </p>
                <div className="flex items-center gap-3 pt-2">
                   <span className="text-red-600 line-through font-bold text-xl uppercase">DE $10</span>
                   <span className="text-green-600 font-bold text-2xl uppercase">Por $0</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center space-y-6">
           <div className="space-y-2">
             <h3 className="font-serif text-2xl md:text-3xl font-bold text-gray-900">
                🎉 ¡Todo esto valorado en más de <span className="line-through">$49 USD</span>…
             </h3>
             <p className="text-xl md:text-2xl text-gray-800">
                totalmente <span className="text-green-600 font-bold underline">GRATIS</span> solo por tiempo limitado!
             </p>
           </div>
           
           <a
              href={checkoutLink}
              className="group relative inline-flex items-center justify-center bg-[#2F5233] hover:bg-[#704F26] text-white font-black py-5 px-12 rounded-full transition-all duration-500 transform hover:scale-105 shadow-xl text-xl md:text-2xl uppercase tracking-tighter overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shine_3s_infinite]" />
              <span className="relative">QUIERO LOS BONOS</span>
            </a>
        </div>
      </div>
    </section>
  );
}
