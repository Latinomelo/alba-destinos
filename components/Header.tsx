import React, { useState } from 'react';
import { InstagramIcon, FacebookIcon, MenuIcon, XIcon } from './IconComponents';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#quienes-somos', label: 'Quiénes Somos' },
    { href: '#experiencias', label: 'Experiencias' },
    { href: '#porque-los-roques', label: 'Por Qué Los Roques' },
    { href: '#paquetes', label: 'Paquetes' },
    { href: '#contacto', label: 'Contacto' },
  ];

  const socialLinks = [
    { href: 'https://www.instagram.com/albadestinosboutique', icon: <InstagramIcon className="h-5 w-5" /> },
    { href: 'https://facebook.com/albadestinosboutique', icon: <FacebookIcon className="h-5 w-5" /> },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const headerOffset = 80; // Offset for the sticky header
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
         top: offsetPosition,
         behavior: "smooth"
      });
    }
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="bg-beige-arena/80 backdrop-blur-md sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="text-2xl font-bold text-dorado-calido tracking-wider">
          ALBA
        </a>

        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="text-verde-oliva hover:text-dorado-calido transition duration-300">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center space-x-4">
          {socialLinks.map((link, index) => (
            <a key={index} href={link.href} target="_blank" rel="noopener noreferrer" className="text-verde-oliva hover:text-dorado-calido transition duration-300">
              {link.icon}
            </a>
          ))}
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-verde-oliva focus:outline-none">
            {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-beige-arena pb-4">
          <nav className="flex flex-col items-center space-y-4">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="text-verde-oliva hover:text-dorado-calido transition duration-300">
                {link.label}
              </a>
            ))}
            <div className="flex items-center space-x-4 pt-4">
              {socialLinks.map((link, index) => (
                <a key={index} href={link.href} target="_blank" rel="noopener noreferrer" className="text-verde-oliva hover:text-dorado-calido transition duration-300">
                  {link.icon}
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
