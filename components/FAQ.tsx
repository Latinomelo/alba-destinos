
import React, { useState } from 'react';

const FaqItem: React.FC<{ question: string; children: React.ReactNode }> = ({ question, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-verde-oliva/20">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left py-4"
        aria-expanded={isOpen}
      >
        <span className="text-lg font-semibold text-verde-oliva">{question}</span>
        <span className="text-2xl text-dorado-calido transform transition-transform duration-300">
            {isOpen ? '-' : '+'}
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="pb-4 text-verde-oliva/80">
          {children}
        </div>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  return (
    <section id="faq" className="py-20 bg-beige-arena">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-verde-oliva mb-12">Preguntas Frecuentes</h2>
        <div className="max-w-3xl mx-auto">
          <FaqItem question="¿Es caro Los Roques?">
            <p>
              Es una experiencia boutique en un Parque Nacional. Medido en horas de playa real por día, suele rendir más que destinos masivos o lejanos donde se pierde mucho tiempo en logística.
            </p>
          </FaqItem>
          <FaqItem question="¿Es complicado llegar?">
            <p>
              Lo hacemos simple: coordinamos vuelos, posada y salidas a cayos. Viajas acompañado desde el inicio hasta el fin de tu viaje, con asistencia en cada conexión.
            </p>
          </FaqItem>
          <FaqItem question="¿Cuál es la mejor época para viajar?">
            <p>
              Los Roques es un paraíso todo el año. Ajustamos el plan según el clima y tus preferencias (viento para kitesurf, aguas más calmas para snorkel, etc.). Los meses de menos lluvia suelen ser de febrero a abril.
            </p>
          </FaqItem>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
