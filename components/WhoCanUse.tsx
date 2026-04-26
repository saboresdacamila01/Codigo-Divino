'use client';

import Image from 'next/image';
import { motion } from 'motion/react';

export default function WhoCanUse() {
  const categories = [
    {
      title: "Profesores y Pastores",
      desc: "Material perfecto para clases, prédicas y discipulados.",
      image: "https://assets.zyrosite.com/mv0J6lreP1hM886K/sala-dos-professores-por-que-a-escola-deve-se-preocupar-com-este-ambiente-2-AVLaE3W48lCNWVZ1.png"
    },
    {
      title: "Estudiantes y nuevos creyentes",
      desc: "Una forma sencilla y poderosa de aprender.",
      image: "https://assets.zyrosite.com/mv0J6lreP1hM886K/necessidades-formativas-escuta-professores-ALpP3B0j83FlqlyL.webp"
    },
    {
      title: "Líderes de célula o grupos pequeños",
      desc: "Una herramienta que transforma vidas.",
      image: "https://assets.zyrosite.com/mv0J6lreP1hM886K/discipulado-iglesias-1024x576-YZ9jqaWD25S24k20.jpg"
    },
    {
      title: "Familias",
      desc: "Enseña a tus hijos de forma visual y memorable.",
      image: "https://assets.zyrosite.com/mv0J6lreP1hM886K/depositphotos_90554238-stock-photo-happy-young-family-reading-a-mxBXLjEWa7tPv4GP.jpg"
    }
  ];

  const checkoutLink = "https://pay.hotmart.com/U105557899W?checkoutMode=10";

  return (
    <section className="relative py-24 px-4 bg-[#704F26] text-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-5xl font-medium text-center mb-16 uppercase tracking-tight">
          ¿Quién puede usarlo?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
          {categories.map((cat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col gap-6"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="bg-white p-4 rounded-xl -mt-10 mx-4 relative shadow-lg">
                <h3 className="text-black font-bold text-lg mb-1">{cat.title}</h3>
                <p className="text-gray-700 text-sm">{cat.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
            <a
              href={checkoutLink}
              className="group relative inline-flex items-center justify-center bg-[#2F5233] hover:bg-[#704F26] text-white font-black py-5 px-12 rounded-full transition-all duration-500 transform hover:scale-105 shadow-xl text-xl md:text-2xl uppercase tracking-tighter overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shine_3s_infinite]" />
              <span className="relative">SI, QUIERO APRENDER</span>
            </a>
          </div>
      </div>
    </section>
  );
}
