
import React from 'react';

interface ExperienceCardProps {
  image: string;
  title: string;
  description: string;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ image, title, description }) => (
  <div className="bg-white rounded-lg shadow-xl overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
    <img src={image} alt={title} className="w-full h-56 object-cover" />
    <div className="p-6">
      <h3 className="text-xl font-bold text-verde-oliva mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  </div>
);

const Experiences: React.FC = () => {
  const experiences = [
    {
      image: 'https://picsum.photos/seed/boutique/600/400',
      title: 'Viajes Boutique a Los Roques',
      description: 'Paquetes personalizados con vuelos, hospedajes seleccionados, traslados y excursiones exclusivas. Cada detalle está diseñado para que el viajero disfrute del equilibrio perfecto entre naturaleza, confort y serenidad.',
    },
    {
      image: 'https://picsum.photos/seed/alba/600/400',
      title: 'Experiencias ALBA',
      description: 'Escapadas románticas, retiros naturales y propuestas sensoriales en contacto directo con el mar. Ideal para quienes buscan desconectar del ruido y reconectar con lo esencial.',
    },
    {
      image: 'https://picsum.photos/seed/coordination/600/400',
      title: 'Coordinación de Viajes Acompañados',
      description: 'Desde Argentina hacia Venezuela, con asistencia y acompañamiento durante todo el recorrido por nuestro equipo local y coordinadores en Los Roques.',
    },
  ];

  return (
    <section id="experiencias" className="py-20 bg-turquesa-suave/20">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-verde-oliva mb-12">Experiencias ALBA</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} {...exp} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experiences;
