import React from 'react';
import { StarIcon, HeartIcon, ShieldCheckIcon, SparklesIcon, GlobeAltIcon, FireIcon } from './IconComponents';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-3xl font-bold text-center text-verde-oliva mb-8">{children}</h2>
);

const SectionSubtitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h3 className="text-2xl font-bold text-verde-oliva mb-4">{children}</h3>
);

const ValueCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="flex flex-col items-center text-center p-4">
    <div className="bg-dorado-calido/20 p-4 rounded-full mb-4">
      {icon}
    </div>
    <h4 className="font-bold text-lg mb-2">{title}</h4>
    <p className="text-sm">{description}</p>
  </div>
);

const About: React.FC = () => {
  const values = [
    { icon: <ShieldCheckIcon className="h-8 w-8 text-dorado-calido" />, title: 'Confianza', description: 'Transmitimos seguridad en cada etapa del viaje.' },
    { icon: <SparklesIcon className="h-8 w-8 text-dorado-calido" />, title: 'Esperanza', description: 'Creemos en el potencial de los destinos que amamos.' },
    { icon: <HeartIcon className="h-8 w-8 text-dorado-calido" />, title: 'Calidez', description: 'Nuestro trato humano y cercano marca la diferencia.' },
    { icon: <StarIcon className="h-8 w-8 text-dorado-calido" />, title: 'Autenticidad', description: 'Cada experiencia se diseña con propósito y detalle.' },
    { icon: <GlobeAltIcon className="h-8 w-8 text-dorado-calido" />, title: 'Respeto', description: 'Promovemos un turismo responsable y sostenible.' },
    { icon: <FireIcon className="h-8 w-8 text-dorado-calido" />, title: 'Pasión', description: 'Amamos mostrar lo mejor de nuestra tierra y del mundo.' },
  ];
  
  return (
    <section id="quienes-somos" className="py-20 bg-beige-arena">
      <div className="container mx-auto px-6">
        <SectionTitle>Quiénes Somos</SectionTitle>
        <p className="text-center max-w-3xl mx-auto mb-12">
          ALBA Destinos Boutique es una agencia de viajes boutique especializada en experiencias exclusivas en Los Roques, Venezuela. Nace con la convicción de que viajar también es una forma de confiar, y que los destinos más auténticos se descubren cuando se viaja con propósito, acompañamiento y sensibilidad. En ALBA diseñamos viajes personalizados, seguros y con alma, para que cada viajero viva la calma, la belleza y la inspiración del Caribe desde un enfoque boutique: pocos pasajeros, atención directa y planificación hecha con detalle.
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-4">
            <SectionSubtitle>El Encuentro Detrás de ALBA</SectionSubtitle>
            <p>ALBA Destinos Boutique nace del encuentro entre Haydee Torrealba y Facundo Venencio, dos profesionales del derecho que comparten una pasión profunda por viajar, descubrir y conectar personas con lugares auténticos, con una visión de turismo humano y responsable.</p>
            <p>Haydee, venezolana, abogada y amante de su tierra, conoce de cerca la esencia y la belleza natural de Venezuela. Su mirada cálida y su amor por su país la impulsan a tender un puente entre dos mundos: el Caribe más puro y el viajero argentino que busca experiencias diferentes.</p>
            <p>Facundo, argentino y abogado, es un viajero curioso que ha recorrido Venezuela y se enamoró de su hospitalidad, su energía y su mar infinito. Desde su visión profesional y humana, entiende lo que su compatriota busca al viajar: confianza, organización, vivencias genuinas y experiencias que inspiren. Su mirada estratégica y humana se une a la pasión de Haydee para hacer posible una propuesta distinta.</p>
            <p>Es así, como ambos decidieron unir sus trayectorias y su espíritu aventurero para crear una propuesta distinta: una agencia de viajes boutique que combina el profesionalismo con la emoción, la planificación con la calidez, y la belleza del Caribe con la confianza de un acompañamiento cercano.</p>
            <p>Así nació ALBA, un proyecto que refleja lo que los une: la luz de los comienzos, la fe en los lugares auténticos y el deseo de compartir con otros el privilegio de descubrir Los Roques, un destino tan perfecto que parece irreal, pero existe —y queremos que más personas lo vivan como nosotros lo sentimos.</p>
          </div>
          <div className="w-full h-full min-h-[400px] rounded-lg shadow-xl overflow-hidden">
             <img src="https://picsum.photos/seed/founders/600/800" alt="Founders of ALBA" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-center mb-16">
            <div>
                <SectionSubtitle>Misión</SectionSubtitle>
                <p>Brindar experiencias de viaje personalizadas y seguras, combinando la organización profesional con la calidez humana. En ALBA Destinos Boutique acompañamos a cada viajero a descubrir todos los lugares más extraordinarios del mundo desde la calma, la belleza y la confianza. Nuestra misión es que cada persona viva una experiencia inolvidable: una pausa, una inspiración y un reencuentro con lo esencial.</p>
            </div>
            <div>
                <SectionSubtitle>Visión</SectionSubtitle>
                <p>🌴 Consolidarnos como la agencia boutique referente en experiencias de lujo y bienestar, reconocida por su atención personalizada, su compromiso con la sostenibilidad y su capacidad para generar confianza. Queremos ser el punto de conexión, abriendo las puertas al mundo con una mirada auténtica, serena y profundamente humana.</p>
            </div>
            <div>
                <SectionSubtitle>Objetivo</SectionSubtitle>
                <p>Posicionar a ALBA Destinos Boutique como la agencia especializada en viajes exclusivos, ofreciendo una propuesta integral que combine planificación personalizada, asistencia permanente y experiencias con identidad. Nuestro objetivo es facilitar que cada viajero argentino y latinoamericano pueda descubrir destinos increíbles con total confianza, disfrutando del equilibrio entre lujo, naturaleza y serenidad. Queremos que cada viaje sea más que un destino: una experiencia que deje huella.</p>
            </div>
        </div>
        
        <div className="bg-white/50 p-8 rounded-lg shadow-lg">
            <SectionTitle>Nuestros Valores</SectionTitle>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                {values.map(value => <ValueCard key={value.title} {...value} />)}
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;
