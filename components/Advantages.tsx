'use client';

import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/image';

export default function Advantages() {
  const advantages = [
    {
      title: "Comprensión profunda:",
      desc: "Entenderás la narrativa bíblica desde Génesis hasta Apocalipsis."
    },
    {
      title: "Comprensión profunda:",
      desc: "Entenderás la narrativa bíblica desde Génesis hasta Apocalipsis."
    },
    {
      title: "Comprensión profunda:",
      desc: "Entenderás la narrativa bíblica desde Génesis hasta Apocalipsis."
    },
    {
      title: "Comprensión profunda:",
      desc: "Entenderás la narrativa bíblica desde Génesis hasta Apocalipsis."
    }
  ];

  return (
    <section className="relative py-20 px-4 bg-white overflow-hidden">
      {/* Background patterns could go here */}
      <div className="absolute inset-0 -z-10 opacity-60">
         <Image 
            src="https://assets.zyrosite.com/mv0J6lreP1hM886K/pergament-papier-hintergrund-textur-16442127221im-YZ9jqabgOjt55JG5.jpg"
            alt="Parchment Texture"
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
         />
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 font-bold uppercase">
            Ventajas de usar <span className="text-[#FFD700] drop-shadow-sm">CÓDIGO DIVINO</span>
          </h2>
        </div>

        <div className="grid gap-4">
          {advantages.map((adv, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white/70 backdrop-blur-sm p-4 rounded-lg flex items-center gap-4 shadow-sm border border-gray-100"
            >
              <div className="bg-green-500 rounded-full p-1 shrink-0">
                <Check className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-900">{adv.title}</p>
                <p className="text-gray-700">{adv.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
