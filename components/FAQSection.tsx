"use client";

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Quelle est la différence entre un masque chirurgical et un masque FFP2 ?",
    answer: "Un masque chirurgical (Type IIR) agit comme un écran protecteur pour votre entourage. Le masque FFP2 constitue un véritable bouclier individuel, filtrant l'air inspiré pour protéger directement le porteur contre les agents pathogènes."
  },
  {
    question: "Combien de temps puis-je porter mon masque ?",
    answer: "Pour une sécurité optimale, remplacez votre masque chirurgical toutes les 4 heures. Un masque FFP2 de haute qualité peut assurer votre protection jusqu'à 8 heures consécutives."
  },
  {
    question: "Vos masques sont-ils certifiés CE ?",
    answer: "Absolument. Chaque bouclier HantaShield est rigoureusement testé et certifié CE. Nos masques chirurgicaux respectent la norme EN 14683 et nos FFP2 la norme EN 149."
  },
  {
    question: "Quels sont les délais de livraison ?",
    answer: "Nous expédions vos commandes depuis la France sous 24h. En choisissant HantaShield, vous recevez votre protection en 1 à 2 jours ouvrés directement chez vous."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-display font-bold text-center text-secondary mb-10">
          Questions Fréquentes
        </h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:border-primary/50"
            >
              <button
                className="w-full px-6 py-4 flex items-center justify-between bg-white text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-secondary text-lg pr-8">{faq.question}</span>
                <ChevronDown 
                  className={clsx(
                    "text-primary transition-transform duration-300 flex-shrink-0",
                    openIndex === index ? "transform rotate-180" : ""
                  )} 
                  size={24} 
                />
              </button>
              
              <div 
                className={clsx(
                  "overflow-hidden transition-all duration-300 ease-in-out",
                  openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <div className="px-6 pb-5 text-gray-600 bg-gray-50 pt-2 border-t border-gray-100">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
