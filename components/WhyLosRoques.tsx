
import React from 'react';
import { CheckCircleIcon } from './IconComponents';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-3xl font-bold text-center text-verde-oliva mb-4">{children}</h2>
);

const SectionSubtitle: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
    <p className={`text-center max-w-3xl mx-auto mb-12 text-lg ${className}`}>{children}</p>
);

const comparisonData = [
    {
        key: '1. Exclusividad Natural',
        alba: 'Parque Nacional con más de 300 cayos vírgenes. Cero turismo masivo, grandes hoteles, o artificios. Solo mar turquesa y silencio real.',
        others: 'Grandes cadenas hoteleras, playas abarrotadas, espectáculos y exclusividad "de marketing".',
    },
    {
        key: '2. Experiencia Boutique',
        alba: 'Posadas seleccionadas frente al mar (ej. La Gotera) con atención personalizada, gastronomía local y trato humano. Navegaciones privadas (ej. Velero Houat) con tripulación, cava VIP y posibilidad de dormir bajo las estrellas.',
        others: 'Alojamiento estandarizado, poca identidad local y experiencias náuticas de alto volumen.',
    },
    {
        key: '3. Belleza Sin Filtros',
        alba: 'Aguas con tonos de azul imposibles, arrecifes de coral y playas desiertas. Las fotos que ves, son la realidad que vives.',
        others: 'La realidad suele requerir filtros para igualar la promesa publicitaria.',
    },
    {
        key: '4. Tiempo de Calidad Absoluta',
        alba: 'Menos logística, más mar. Viaje con solo una conexión aérea. Cada día organizado con precisión: snorkel, paddle y descanso en cayos. El tiempo se aprovecha al máximo, sin multitudes ni traslados largos.',
        others: 'Traslados largos, diferencia horaria, días perdidos y tiempo de ocio consumido por la planificación.',
    },
    {
        key: '5. "Todo Incluido" con Alma',
        alba: 'Un servicio gourmet: desayunos frente al mar, lunch boxes premium en los cayos, cava VIP y cenas con pescado fresco. Todo planificado para que solo disfrutes.',
        others: 'El “todo incluido” tradicional: buffets masivos y experiencias que sacrifican la calidad por la cantidad.',
    },
]

const WhyLosRoques: React.FC = () => {
  return (
    <section id="porque-los-roques" className="py-20 bg-beige-arena">
      <div className="container mx-auto px-6">
        <SectionTitle>💎 ¿Por qué Los Roques con ALBA?</SectionTitle>
        <SectionSubtitle className="italic">La diferencia no es el precio, es la esencia del paraíso que eliges.</SectionSubtitle>
        <p className="text-center max-w-3xl mx-auto mb-16 text-gray-700">
          Mientras otros destinos ofrecen experiencias estandarizadas y masivas, en Los Roques con ALBA, la promesa es una vivencia naturalmente exclusiva, íntima y curada en el Caribe más puro.
        </p>

        <div className="bg-white p-8 md:p-12 rounded-lg shadow-xl mb-16">
          <h3 className="text-2xl font-bold text-center text-verde-oliva mb-8">Nuestro Diferencial en 5 Claves de Lujo Auténtico</h3>
          <div className="space-y-6">
            {comparisonData.map(item => (
                <div key={item.key} className="grid md:grid-cols-3 gap-6 border-b pb-6 last:border-b-0 last:pb-0">
                    <div className="md:col-span-1 font-bold text-dorado-calido text-lg">{item.key}</div>
                    <div className="md:col-span-1 bg-turquesa-suave/10 p-4 rounded-md">
                        <h4 className="font-semibold text-verde-oliva mb-2">Los Roques con ALBA</h4>
                        <p className="text-sm text-gray-700">{item.alba}</p>
                    </div>
                    <div className="md:col-span-1 bg-gray-100 p-4 rounded-md">
                        <h4 className="font-semibold text-gray-600 mb-2">Otros Destinos Masivos</h4>
                        <p className="text-sm text-gray-600">{item.others}</p>
                    </div>
                </div>
            ))}
          </div>
        </div>

        <div className="text-center">
            <h3 className="text-2xl font-bold text-verde-oliva mb-6">🎯 Por qué Elegir a ALBA: Especialistas en un Solo Paraíso</h3>
            <p className="max-w-3xl mx-auto mb-8">Viajar a Los Roques con ALBA no es comprar un paquete; es invertir en una experiencia de viaje curada por expertos.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
                <div className="bg-white/50 p-6 rounded-lg shadow-md">
                    <h4 className="font-bold text-lg mb-2 text-dorado-calido">Foco Absoluto</h4>
                    <p>Somos especialistas exclusivos en Los Roques. Sabemos qué cayo te va a enamorar y en qué posada te sentirás como en casa.</p>
                </div>
                 <div className="bg-white/50 p-6 rounded-lg shadow-md">
                    <h4 className="font-bold text-lg mb-2 text-dorado-calido">Curaduría Boutique</h4>
                    <p>No vendemos paquetes copy-paste. Diseñamos viajes a la medida que combinan el alojamiento ideal, las navegaciones perfectas y la gastronomía local más auténtica.</p>
                </div>
                 <div className="bg-white/50 p-6 rounded-lg shadow-md">
                    <h4 className="font-bold text-lg mb-2 text-dorado-calido">Acompañamiento 360°</h4>
                    <p>Seguridad y respaldo desde Buenos Aires hasta tu regreso. Coordinamos vuelos, conexiones y asistencia en destino con nuestra red local confiable.</p>
                </div>
                 <div className="bg-white/50 p-6 rounded-lg shadow-md">
                    <h4 className="font-bold text-lg mb-2 text-dorado-calido">Transparencia</h4>
                    <p>Te explicamos exactamente qué incluye y qué no, sin letra chica. Viajas con seguridad emocional sabiendo que cuidamos cada detalle.</p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default WhyLosRoques;
