
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-beige-arena border-t border-verde-oliva/20 py-8">
      <div className="container mx-auto px-6 text-center text-verde-oliva/70">
        <p className="font-bold text-lg mb-2 text-dorado-calido">ALBA Destinos Boutique</p>
        <p>&copy; {new Date().getFullYear()} Todos los derechos reservados.</p>
        <p className="text-sm mt-2">Av. Alicia Moreau de Justo 740, CABA, Argentina</p>
      </div>
    </footer>
  );
};

export default Footer;
