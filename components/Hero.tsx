
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section 
      id="home" 
      className="relative h-screen flex items-center justify-center text-center bg-cover bg-center"
      style={{ backgroundImage: "url('https://picsum.photos/seed/losroques/1920/1080')" }}
    >
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="relative z-10 px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight shadow-lg">
          Los Roques: El Paraíso Natural de Venezuela
        </h1>
        <p className="text-lg md:text-xl text-beige-arena mb-8 max-w-3xl mx-auto shadow-lg">
          Diseñamos viajes personalizados, seguros y con alma, para que vivas la calma, la belleza y la inspiración del Caribe desde un enfoque boutique.
        </p>
        <a 
          href="#paquetes" 
          className="bg-dorado-calido text-verde-oliva font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition duration-300 text-lg"
        >
          Descubrir Experiencias
        </a>
      </div>
    </section>
  );
};

export default Hero;
