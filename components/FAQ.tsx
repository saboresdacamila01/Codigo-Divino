'use client';

import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQ() {
  const faqs = [
    {
      question: "1. ¿Cómo recibiré el material después de la compra?",
      answer: "Una vez confirmado el pago, recibirás un correo electrónico con el acceso inmediato a todo el contenido digital. No necesitas esperar ni pagar envío. Todo es 100% online y accesible desde cualquier dispositivo."
    },
    {
      question: "2. ¿Y si el material no es lo que esperaba?",
      answer: "No te preocupes. Tienes 7 días de garantía incondicional. Si el contenido no cumple tus expectativas, puedes solicitar tu reembolso total sin complicaciones."
    },
    {
      question: "3. ¿Necesito tener conocimientos previos de la Biblia para aprovechar el contenido?",
      answer: "¡Para nada! CÓDIGO DIVINO fue diseñado para todos: nuevos creyentes, estudiantes, líderes, padres o pastores. El lenguaje es claro, práctico y accesible."
    },
    {
      question: "4. ¿Por qué es tan económico? ¿Es un producto confiable?",
      answer: "Queremos que miles de personas tengan acceso a este estudio sin barreras. El bajo precio no refleja baja calidad, sino una misión: facilitar el aprendizaje bíblico a todo cristiano comprometido. Más de 4.000 personas ya han confiado en nosotros."
    },
    {
      question: "5. ¿Puedo pagar en mi moneda local?",
      answer: "Sí. Aunque el precio esté en USD, al momento de la compra podrás pagar automáticamente en tu moneda local, usando tarjeta de crédito, débito o billetera digital de forma segura."
    }
  ];

  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16 space-y-4">
           <div className="flex justify-center mb-4">
             <HelpCircle className="w-12 h-12 text-gold animate-pulse" />
           </div>
           <h2 className="font-serif text-3xl md:text-5xl font-medium text-gray-900 uppercase">
             Preguntas <span className="font-bold">Frecuentes (FAQ)</span>
           </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden bg-gray-50/50">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 text-left flex justify-between items-center bg-white hover:bg-gray-50 transition-colors"
      >
        <span className="font-bold text-gray-900 text-lg md:text-xl pr-8">{question}</span>
        <ChevronDown className={`w-6 h-6 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-0 text-gray-700 leading-relaxed text-lg border-t border-gray-100">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
