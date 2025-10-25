
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experiences from './components/Experiences';
import WhyLosRoques from './components/WhyLosRoques';
import Destination from './components/Destination';
import Testimonials from './components/Testimonials';
import Packages from './components/Packages';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-beige-arena text-verde-oliva min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Experiences />
        <WhyLosRoques />
        <Destination />
        <Packages />
        <FAQ />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
