
import React from 'react';
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon, InstagramIcon, FacebookIcon } from './IconComponents';

const ContactInfoItem: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="flex items-start space-x-4">
    <div className="flex-shrink-0 mt-1 text-dorado-calido">{icon}</div>
    <div>
      <h4 className="font-bold">{title}</h4>
      <div className="text-verde-oliva/80">{children}</div>
    </div>
  </div>
);

const Contact: React.FC = () => {
  return (
    <section id="contacto" className="py-20 bg-verde-oliva text-beige-arena">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Contacto</h2>
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <ContactInfoItem icon={<PhoneIcon className="h-6 w-6" />} title="Teléfono de Contacto">
              <a href="tel:+5491165206929" className="hover:text-dorado-calido">+54 9 11 6520-6929</a>
            </ContactInfoItem>
            <ContactInfoItem icon={<MailIcon className="h-6 w-6" />} title="Correo de Contacto">
              <a href="mailto:albadestinosboutique@gmail.com" className="hover:text-dorado-calido">albadestinosboutique@gmail.com</a>
            </ContactInfoItem>
            <ContactInfoItem icon={<MapPinIcon className="h-6 w-6" />} title="Dirección">
              <p>Av. Alicia Moreau de Justo 740, C1107AAP, Ciudad Autónoma de Buenos Aires, Argentina</p>
            </ContactInfoItem>
            <ContactInfoItem icon={<ClockIcon className="h-6 w-6" />} title="Horarios">
              <p>Lunes a Viernes de 10:00 a 18:00 hs</p>
              <p>Sábados de 10:00 a 13:00 hs</p>
            </ContactInfoItem>
             <div className="flex space-x-6 pt-4">
                <a href="https://www.instagram.com/albadestinosboutique" target="_blank" rel="noopener noreferrer" className="hover:text-dorado-calido transition duration-300">
                    <InstagramIcon className="h-8 w-8" />
                </a>
                <a href="https://facebook.com/albadestinosboutique" target="_blank" rel="noopener noreferrer" className="hover:text-dorado-calido transition duration-300">
                    <FacebookIcon className="h-8 w-8" />
                </a>
            </div>
          </div>
          <div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.159230554032!2d-58.3663809233958!3d-34.60013095750275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a33528b8f36c5d%3A0x6a1050a4d339223e!2sAv.%20Alicia%20Moreau%20de%20Justo%20740%2C%20C1107AAP%20CABA!5e0!3m2!1ses-419!2sar!4v1716320000000!5m2!1ses-419!2sar"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-lg shadow-xl"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
