'use client';

import Image from 'next/image';
import { Lock, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function Guarantee() {
  return (
    <section className="py-24 px-4 bg-gray-50 overflow-hidden text-center">
      <div className="max-w-3xl mx-auto space-y-12">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-8 md:flex-row md:justify-center md:text-left"
        >
          <div className="relative w-40 h-40 shrink-0">
             <Image 
                src="https://assets.zyrosite.com/skGE4RuBh5HDCCai/garantia-YrDNbk5xkXtbRqee.png"
                alt="Garantía de Satisfacción"
                fill
                className="object-contain"
                referrerPolicy="no-referrer"
             />
          </div>
          <div className="space-y-4">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              Garantía Incondicional de 7 Días
            </h2>
            <p className="text-lg text-gray-700 italic">
               &quot;Tu satisfacción es nuestra prioridad absoluta. Prueba el material sin riesgos.&quot;
            </p>
          </div>
        </motion.div>

        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 space-y-6">
          <div className="flex justify-center mb-6">
            <ShieldCheck className="w-16 h-16 text-green-500" />
          </div>
          <h3 className="font-sans text-2xl md:text-3xl font-bold text-gray-900">
             ¿Aún tienes dudas? Tranquilo, tu compra está 100% protegida.
          </h3>
          <div className="space-y-4 text-lg text-gray-700 leading-relaxed text-left md:text-center">
            <p>
              Si por cualquier motivo el contenido que recibes no cumple con lo prometido, tienes hasta <span className="font-bold underline">7 días</span> para solicitar el reembolso <span className="font-bold">completo</span>, sin preguntas ni complicaciones.
            </p>
            <p className="font-medium text-gray-900">
              Recuerda que tu acceso es <span className="text-hotmart-green">de por vida</span>, y constantemente añadimos nuevos materiales diseñados para fortalecer tu fe, tu ministerio y tu enseñanza en la Iglesia.
            </p>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-200">
           <div className="flex flex-col items-center gap-6">
              <p className="text-gray-900 font-black text-xl md:text-2xl uppercase tracking-[0.2em] mb-2">
                Seguridad garantizada por Hotmart
              </p>
              <div className="flex items-center gap-8">
                 <div className="flex flex-col items-center gap-2">
                    <div className="bg-green-100 p-4 rounded-full shadow-inner">
                      <Lock className="w-10 h-10 text-[#07BA19]" />
                    </div>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Pago Seguro</span>
                 </div>
                 <div className="flex flex-col items-center gap-2">
                    <div className="bg-green-100 p-4 rounded-full shadow-inner">
                      <ShieldCheck className="w-10 h-10 text-[#07BA19]" />
                    </div>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Garantizado</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
