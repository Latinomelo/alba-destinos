import React, { useState } from 'react';

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 text-sm md:text-base font-semibold rounded-t-lg transition-colors duration-300 whitespace-nowrap ${
      active
        ? 'bg-white text-verde-oliva border-b-2 border-dorado-calido'
        : 'bg-transparent text-verde-oliva/70 hover:bg-white/50'
    }`}
  >
    {children}
  </button>
);

const Destination: React.FC = () => {
  const [activeTab, setActiveTab] = useState('QueHacer');

  const content: { [key: string]: React.ReactNode } = {
    QueHacer: (
      <div className="space-y-4">
        <p>Una de las principales atracciones de Los Roques es el buceo y el snorkel. Sus aguas cristalinas y su rica biodiversidad marina hacen de este destino un paraíso submarino.</p>
        <ul className="list-disc list-inside space-y-2">
            <li><strong>Buceo y Snorkel:</strong> Explora arrecifes de coral coloridos, cuevas submarinas, y nada con una gran variedad de peces tropicales, tortugas marinas, y delfines.</li>
            <li><strong>Pesca Deportiva:</strong> Un lugar ideal para la pesca, con la posibilidad de capturar peces como el pez vela, el atún y el dorado.</li>
            <li><strong>Kitesurf:</strong> El viento constante y las aguas transparentes hacen de este archipiélago un destino privilegiado para los amantes de este deporte acuático. Hay escuelas locales para principiantes.</li>
        </ul>
      </div>
    ),
    SitiosTuristicos: (
      <div className="space-y-4">
         <p>Además de las actividades acuáticas, en Los Roques también podrás disfrutar de la belleza natural de sus playas y paisajes. A continuación, los mejores sitios turísticos:</p>
        <ul className="list-disc list-inside space-y-2 font-semibold">
          <li>Cayo de Agua: Con sus impresionantes playas de arena blanca y aguas turquesas.</li>
          <li>Cayo Crasqui: Famoso por sus colores y su tranquilidad.</li>
          <li>Madriski: Uno de los cayos más visitados por la cercanía a Gran Roque, ideal para pesca con moscas y buceo.</li>
          <li>Isla Gran Roque: La isla principal, con un pueblo pesquero, un pequeño aeropuerto y oferta de deportes acuáticos.</li>
          <li>Noronky: Espectaculares playas, formaciones coralinas y naufragios visibles que atraen al turismo.</li>
          <li>Cayos Dos Mosquises: Sirven como centro de conservación y estudio, especialmente de tortugas marinas.</li>
        </ul>
      </div>
    ),
    MejorEpoca: (
      <div className="space-y-4">
        <h4 className="font-bold">Mejor Época para Visitar</h4>
        <p>Los mejores meses para tener buen tiempo en los archipiélagos son <strong>febrero, marzo y abril</strong>. En estos 3 meses el clima es más calmado y no tiene días lluviosos.</p>
        <h4 className="font-bold">Meses Menos Recomendados</h4>
        <p>Los meses que no son tan recomendados serían noviembre y diciembre, ya que en esas épocas del año los días son más lluviosos, por lo cual no permitirían disfrutar de los hermosos paisajes.</p>
      </div>
    ),
    HospedajeYGastronomia: (
      <div className="space-y-4">
        <h4 className="font-bold">Hospedaje</h4>
        <p>En Gran Roque, la isla principal, encontrarás una variedad de posadas. También puedes optar por quedarte en alguna de las islas más pequeñas del archipiélago, donde encontrarás opciones de alojamiento más exclusivas para un ambiente más íntimo. Se recomienda reservar con anticipación, especialmente en temporadas altas.</p>
        <h4 className="font-bold">Gastronomía</h4>
        <p>En Los Roques podrás disfrutar de deliciosos platillos a base de pescado y mariscos frescos. Prueba la tradicional arepa con pescado fresco, las langostas, los pargos y los camarones. No te pierdas la oportunidad de degustar frutas tropicales y refrescantes cócteles mientras disfrutas de las impresionantes vistas del mar Caribe.</p>
      </div>
    ),
    Recomendaciones: (
        <div className="space-y-4">
            <p>Para disfrutar al máximo de tu visita a Los Roques, te recomendamos:</p>
            <ul className="list-disc list-inside space-y-2">
                <li>Llevar tu documento de identidad original.</li>
                <li>Usar protector solar, sombreros y repelente de insectos, ya que el sol puede ser intenso.</li>
                <li>Traer tus propios artículos de snorkel o buceo si los tienes para una mayor experiencia.</li>
                <li>No olvidar llevar suficiente agua y alimentos para tu visita a los cayos.</li>
                <li>Informarte sobre las regulaciones de pesca y buceo para proteger el ecosistema marino.</li>
                <li>Antes de tu viaje, investigar sobre las diferentes playas y cayos que deseas visitar para organizar tu itinerario.</li>
            </ul>
        </div>
    )
  };

  return (
    <section id="destino" className="py-20 bg-turquesa-suave/20">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-verde-oliva mb-4">🌅 Descubre Los Roques</h2>
        <p className="text-center max-w-3xl mx-auto mb-12">
            A solo 160 km de la costa venezolana, el Archipiélago de Los Roques es un conjunto de más de 300 islas y cayos que conforman uno de los ecosistemas marinos más hermosos del planeta. Declarado Parque Nacional en 1972, es una de las joyas naturales más exclusivas del Caribe. Sus playas de arena blanca, su arrecife coralino, aguas cristalinas y su biodiversidad lo han convertido en un destino protegido y admirado a nivel mundial.
        </p>
        <div className="grid md:grid-cols-3 gap-10 items-center">
            <div className="w-full h-96 rounded-lg shadow-xl overflow-hidden md:col-span-1">
                <img src="https://picsum.photos/seed/destination/600/800" alt="Los Roques" className="w-full h-full object-cover" />
            </div>
            <div className="md:col-span-2">
                <div className="border-b border-gray-300 flex space-x-1 overflow-x-auto pb-1">
                    <TabButton active={activeTab === 'QueHacer'} onClick={() => setActiveTab('QueHacer')}>Qué Hacer</TabButton>
                    <TabButton active={activeTab === 'SitiosTuristicos'} onClick={() => setActiveTab('SitiosTuristicos')}>Sitios Turísticos</TabButton>
                    <TabButton active={activeTab === 'MejorEpoca'} onClick={() => setActiveTab('MejorEpoca')}>Mejor Época</TabButton>
                    <TabButton active={activeTab === 'HospedajeYGastronomia'} onClick={() => setActiveTab('HospedajeYGastronomia')}>Hospedaje y Gastronomía</TabButton>
                    <TabButton active={activeTab === 'Recomendaciones'} onClick={() => setActiveTab('Recomendaciones')}>Recomendaciones</TabButton>
                </div>
                <div className="bg-white p-6 rounded-b-lg rounded-r-lg shadow-md min-h-[300px]">
                    {content[activeTab]}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Destination;
