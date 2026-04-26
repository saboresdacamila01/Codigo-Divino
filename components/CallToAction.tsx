'use client';

import Image from 'next/image';
import { Check, Lock, Smartphone, Timer } from 'lucide-react';
import { motion } from 'motion/react';

export default function CallToAction() {
  const checkoutLink = "https://pay.hotmart.com/U105557899W?checkoutMode=10";

  const includes = [
    "170 Bosquejos del Libro de Josué",
    "Exodo - Versiculo por Versiculo",
    "Genesis - Versiculo por Versiculo",
    "Levitico - Versiculo por Versiculo",
    "30 Dias de Oración",
    "BONO 1: Los 10 Mandamientos",
    "BONO 2: Los Milagros de Jesús",
    "BONO 3: Historias Bíblicas para toda la familia",
    "BONO 4: Devocionales de Poder",
    "BONO 5: Manual de Interpretación Bíblica para Principiantes"
  ];

  return (
    <section className="py-24 px-4 bg-gray-50 border-t border-gray-100">
      <div className="max-w-4xl mx-auto">
        
        {/* Pain / Reassurance Section */}
        <div className="text-center mb-20 space-y-6">
           <h2 className="font-serif text-3xl md:text-5xl font-medium text-[#704F26] uppercase">
              ¿Te has sentido <span className="font-bold underline italic">perdido</span> al leer la Biblia?
           </h2>
           <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
              Muchos creyentes luchan con la falta de disciplina y claridad. Intentan leer la Biblia pero se frustran por no saber cómo entenderla o aplicarla. <span className="font-bold">CÓDIGO DIVINO</span> es la guía visual que te toma de la mano y te acompaña a través de cada etapa del conocimiento bíblico.
           </p>
        </div>

        {/* Pricing Card */}
        <div className="bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl border border-zinc-800">
          <div className="bg-red-600 py-3 px-8 text-center animate-pulse">
             <span className="text-white font-black text-base uppercase tracking-widest flex items-center justify-center gap-2">
                <Timer className="w-5 h-5" /> ✨ Oferta por tiempo LIMITADO ✨
             </span>
          </div>
          
          <div className="p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2 aspect-square relative drop-shadow-[0_20px_60px_rgba(255,215,0,0.3)]">
               <Image 
                src="https://assets.zyrosite.com/skGE4RuBh5HDCCai/mockup-ca3digo-divino-copiar-mv0JOxgVJxsM0wXR.webp"
                alt="Product Package"
                fill
                className="object-contain"
                referrerPolicy="no-referrer"
               />
            </div>

            <div className="w-full md:w-1/2 space-y-8">
              <div className="space-y-4 text-center md:text-left">
                <h3 className="text-white font-serif text-3xl font-extrabold uppercase leading-tight">
                   PRECIO ESPECIAL DE LANZAMIENTO
                </h3>
                <div className="flex items-center justify-center md:justify-start gap-4">
                   <div className="text-zinc-500 line-through text-2xl font-bold uppercase">$49,00 USD</div>
                   <div className="flex items-baseline gap-1">
                     <span className="text-red-500 font-black text-6xl md:text-8xl drop-shadow-[0_0_20px_rgba(239,68,68,0.3)] animate-pulse">$9,90</span>
                     <span className="text-red-500 font-black text-2xl uppercase tracking-tighter">USD</span>
                   </div>
                </div>
                <p className="text-zinc-300 text-lg font-medium italic bg-zinc-800 inline-block px-4 py-1 rounded-lg">
                  (Puedes pagar en tu moneda local)
                </p>
              </div>

              <div className="space-y-4 border-t border-zinc-800 pt-6">
                <div className="text-[#FFD700] font-black uppercase text-xs tracking-[0.2em] mb-4">
                   Al acceder hoy recibirás:
                </div>
                <ul className="grid grid-cols-1 gap-2">
                  {includes.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-zinc-200 text-sm font-medium">
                       <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                       <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6 pt-4">
                <a
                  href={checkoutLink}
                  className="group relative inline-flex items-center justify-center w-full bg-[#2F5233] hover:bg-[#704F26] text-white font-black py-6 px-4 rounded-2xl text-center transition-all duration-500 transform hover:scale-[1.02] shadow-[0_10px_40px_rgba(0,0,0,0.4)] text-2xl uppercase tracking-tight overflow-hidden"
                >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shine_3s_infinite]" />
                  <span className="relative z-10">QUIERO EL CÓDIGO DIVINO</span>
                </a>
                
                <div className="space-y-6 border-t border-zinc-800 pt-8">
                   <div className="flex flex-wrap justify-center md:justify-start gap-8">
                     <div className="flex items-center gap-3">
                        <div className="bg-green-500/20 p-2 rounded-full">
                          <Lock className="w-6 h-6 text-green-500" />
                        </div>
                        <span className="text-white font-black text-lg uppercase tracking-tight">Acceso Seguro</span>
                     </div>
                     <div className="flex items-center gap-3">
                        <div className="bg-green-500/20 p-2 rounded-full">
                          <Smartphone className="w-6 h-6 text-green-500" />
                        </div>
                        <span className="text-white font-black text-lg uppercase tracking-tight">Multi-dispositivo</span>
                     </div>
                   </div>
                   
                   <div className="bg-zinc-800/50 p-6 rounded-2xl border border-zinc-700/50 flex items-center gap-4 group hover:bg-zinc-800 transition-all">
                     <div className="bg-[#FFD700] text-black w-14 h-14 flex items-center justify-center rounded-xl text-3xl shadow-[0_0_20px_rgba(255,215,0,0.3)] shrink-0">
                        📩
                     </div>
                     <div className="space-y-1">
                        <p className="text-[#FFD700] font-black text-xl uppercase leading-none">Entrega Inmediata</p>
                        <p className="text-zinc-400 text-sm font-bold">Recibe el acceso en tu correo al instante.</p>
                     </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
