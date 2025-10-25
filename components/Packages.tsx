
import React, { useState } from 'react';
import { StarIcon } from './IconComponents';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-3xl font-bold text-center text-verde-oliva mb-12">{children}</h2>
);

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button
      onClick={onClick}
      className={`px-6 py-3 text-lg font-semibold rounded-t-lg transition-colors duration-300 border-b-4 ${
        active
          ? 'bg-white text-verde-oliva border-dorado-calido'
          : 'bg-transparent text-verde-oliva/70 hover:bg-white/50 border-transparent'
      }`}
    >
      {children}
    </button>
);

const PackageTable: React.FC<{ data: { item: string, detail: string }[], title: string }> = ({ data, title }) => (
    <div className="overflow-x-auto">
        <h4 className="text-xl font-bold text-verde-oliva mb-4">{title}</h4>
        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead className="bg-turquesa-suave/20">
                <tr>
                    <th className="py-2 px-4 border-b text-left w-1/3">Servicio Incluido</th>
                    <th className="py-2 px-4 border-b text-left">Detalle</th>
                </tr>
            </thead>
            <tbody>
                {data.map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                        <td className="py-2 px-4 border-b font-medium">{row.item}</td>
                        <td className="py-2 px-4 border-b">{row.detail}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const Packages: React.FC = () => {
    const [activeTab, setActiveTab] = useState('Posada');

    const asistenciaData = [
        { item: "Boletos Aéreos I/V", detail: "Desde Buenos Aires / Caracas / Buenos Aires (otras ciudades a consultar)." },
        { item: "Bienvenida Personalizada", detail: "A su llegada a Venezuela, un representante de ALBA le recibirá con asistencia exclusiva." },
        { item: "Conexión a Los Roques", detail: "Vuelo nacional Caracas – Los Roques – Caracas, con recepción directa en la pista." },
        { item: "Traslados", detail: "Asistencia personalizada en el aeropuerto y traslado de equipaje." },
        { item: "Pernocta Opcional", detail: "Noche opcional en Hotel Gran Cacique para llegadas que requieran pernocta." },
    ];
    
    const posadaData = [
        { item: "Alojamiento Premium", detail: "Habitación estándar con cama queen, baño privado, A/C, TV satelital, caja de seguridad y amenities." },
        { item: "Pensión Completa Gourmet", detail: "Desayunos a la carta, almuerzos tipo lunch box gourmet en la playa y cenas a cuatro tiempos." },
        { item: "Paseos a Cayos (3)", detail: "Incluye Francisky, Madrisqui o banco de arena." },
        { item: "Detalles Exclusivos", detail: "Cavas VIP con snacks, frutas y bebidas. Coffee Time al regreso con bollería artesanal." },
        { item: "Confort en Playa", detail: "Toldo, sillas y toallas de playa." },
        { item: "Servicios Adicionales", detail: "Wi-Fi satelital y planta eléctrica." },
        { item: "Check-in / Check-out", detail: "17:00 / 15:00" },
    ];
    
    const veleroData = [
        { item: "Alojamiento a Bordo", detail: "Camarotes matrimoniales con baño y agua dulce." },
        { item: "Gastronomía Marina", detail: "Desayunos, almuerzos y cenas calientes servidas a bordo con el pescado del día." },
        { item: "Visitas Diarias a Islas", detail: "Recorridos a Francisky, Saky Saky y Madrisky." },
        { item: "Comodidades", detail: "Sillas, sombrillas y cava con bebidas refrescantes." },
        { item: "Servicio", detail: "Tripulación profesional y atención personalizada." },
    ];
    
    const optionalActivitiesData = [
        { item: "Deportes de Viento", detail: "Kitesurf / Windsurf: Ideal gracias a los vientos alisios constantes y aguas someras." },
        { item: "Actividades Acuáticas", detail: "Kayak / Paddle-board (SUP): Reme sobre aguas cristalinas en zonas tranquilas." },
        { item: "Aventura de Pesca", detail: "Pesca Deportiva: Reconocido por fly fishing y bonefish." },
        { item: "Navegación Privada", detail: "Sailing / Catamarán / Lancha: Navegar entre cayos (island-hopping) para rutas privadas." },
        { item: "Island-hopping Básico", detail: "Recorridos ligeros de observación de fauna, naturaleza, y trekking ligero." },
    ];
    
    const additionalToursData = [
        { item: "Noronky o Crasky", detail: "Paseo en lancha (2 pax) - Ref. USD 120" },
        { item: "Rabusky o Agustín", detail: "Paseo en lancha (2 pax) - Ref. USD 120" },
        { item: "Saky o Espenky", detail: "Paseo en lancha (2 pax) - Ref. USD 150" },
        { item: "Mini Tour (Noronky + Crasky + Rabusky)", detail: "Recorrido combinado - Ref. USD 150" },
        { item: "Sebastopol", detail: "Excursión especial - Ref. USD 200" },
        { item: "Cayo de Agua", detail: "Excursión premium (muy solicitada) - Ref. USD 200" },
        { item: "Charter privado", detail: "Experiencia exclusiva personalizada - Ref. USD 600" },
    ];

    return (
        <section id="paquetes" className="py-20 bg-white">
            <div className="container mx-auto px-6 space-y-16">
                <SectionTitle>🌴 ALBA Destinos Boutique: Paquetes de Lujo y Autenticidad</SectionTitle>

                <div>
                     <PackageTable data={asistenciaData} title="✈️ 1. Su Viaje Comienza con Asistencia Integral" />
                </div>
                
                <div>
                    <h3 className="text-2xl font-bold text-center text-verde-oliva mb-8">🏝 2. Experiencias de Estadía Exclusivas en Los Roques</h3>
                    <div className="flex justify-center border-b border-gray-300 mb-8">
                        <TabButton active={activeTab === 'Posada'} onClick={() => setActiveTab('Posada')}>Posada La Gotera</TabButton>
                        <TabButton active={activeTab === 'Velero'} onClick={() => setActiveTab('Velero')}>Velero Houat</TabButton>
                    </div>
                    <div>
                        {activeTab === 'Posada' && (
                            <div className="grid md:grid-cols-2 gap-8 items-center">
                                <div>
                                    <h4 className="text-xl font-bold text-verde-oliva mb-4">🌅 Posada La Gotera – Frente al Mar</h4>
                                    <p className="mb-4">Ideal para quienes buscan relax, confort y una gastronomía local con estilo, todo frente a las aguas turquesas.</p>
                                    <PackageTable data={posadaData} title="Incluye en el Paquete (3 días / 2 noches ref.)" />
                                </div>
                                <img src="https://picsum.photos/seed/posada/600/400" alt="Posada La Gotera" className="rounded-lg shadow-xl w-full h-full object-cover"/>
                            </div>
                        )}
                        {activeTab === 'Velero' && (
                            <div className="grid md:grid-cols-2 gap-8 items-center">
                                <div>
                                    <h4 className="text-xl font-bold text-verde-oliva mb-4">⛵ Velero Houat – Aventura Sofisticada</h4>
                                    <p className="mb-4">Viva el Caribe desde una perspectiva íntima y exclusiva. Despierte cada día frente a una isla diferente y disfrute la magia de navegar.</p>
                                    <PackageTable data={veleroData} title="Incluye en el Paquete (3 días / 2 noches ref.)" />
                                </div>
                                <img src="https://picsum.photos/seed/velero/600/400" alt="Velero Houat" className="rounded-lg shadow-xl w-full h-full object-cover"/>
                            </div>
                        )}
                    </div>
                </div>

                <div className="bg-dorado-calido/10 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-center text-verde-oliva mb-6">💎 3. Los Detalles Que Marcan la Diferencia (Valor "Boutique")</h3>
                    <ul className="grid md:grid-cols-2 gap-x-8 gap-y-4 max-w-4xl mx-auto">
                        <li className="flex items-start"><StarIcon className="h-5 w-5 text-dorado-calido mr-2 mt-1 flex-shrink-0"/><strong>Regalo de Bienvenida:</strong> Carry-on de obsequio con nuestro logo, entregado en Buenos Aires.</li>
                        <li className="flex items-start"><StarIcon className="h-5 w-5 text-dorado-calido mr-2 mt-1 flex-shrink-0"/><strong>Comodidad en el Viaje:</strong> Franela Dry Fit de cortesía por persona.</li>
                        <li className="flex items-start"><StarIcon className="h-5 w-5 text-dorado-calido mr-2 mt-1 flex-shrink-0"/><strong>Asistencia 24/7:</strong> Atención local permanente durante toda la experiencia.</li>
                        <li className="flex items-start"><StarIcon className="h-5 w-5 text-dorado-calido mr-2 mt-1 flex-shrink-0"/><strong>Traslados Privados:</strong> Asistencia personalizada en cada etapa del viaje.</li>
                        <li className="flex items-start"><StarIcon className="h-5 w-5 text-dorado-calido mr-2 mt-1 flex-shrink-0"/><strong>Servicio de Concierge:</strong> Para gestionar upgrades y requerimientos especiales.</li>
                    </ul>
                </div>

                <div>
                    <PackageTable data={optionalActivitiesData} title="🌊 4. Actividades y Exploraciones Opcionales" />
                </div>
                
                <div>
                    <PackageTable data={additionalToursData} title="🚤 5. Paseos Adicionales y Cayos Exclusivos (Opcional)" />
                    <p className="text-sm text-gray-500 mt-2">Nota: Los precios son orientativos y pueden variar. Todos los paseos incluyen sillas, sombrilla y cava con bebidas.</p>
                </div>

                 <div className="bg-turquesa-suave/10 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-center text-verde-oliva mb-6">🧾 6. Condiciones de Reserva y Pago</h3>
                    <ul className="list-disc list-inside space-y-2 max-w-3xl mx-auto">
                        <li><strong>Reserva Inicial:</strong> 30% del monto total para asegurar boletos y fechas de hospedaje.</li>
                        <li><strong>Saldo Restante:</strong> Antes del viaje o a su llegada a Venezuela (según acuerdo).</li>
                        <li><strong>Opciones de Pago:</strong> Transferencia o depósito en divisas (USD o EUR).</li>
                        <li><strong>Financiamiento:</strong> Opcional en hasta 3 cuotas mensuales (reservas con 60 días de antelación). El paquete se confirma al recibir el primer pago.</li>
                        <li><strong>Precios:</strong> Corresponden a temporada baja y pueden variar según fecha y disponibilidad aérea.</li>
                        <li><strong>Modificaciones:</strong> Hasta 30 días antes del viaje, sujetas a disponibilidad.</li>
                        <li><strong>Cancelaciones:</strong> La reserva inicial no es reembolsable, pero puede aplicarse a una nueva fecha dentro de los 6 meses siguientes.</li>
                        <li><strong>Fuerza Mayor:</strong> Se ofrecerá reprogramación o crédito equivalente.</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Packages;
