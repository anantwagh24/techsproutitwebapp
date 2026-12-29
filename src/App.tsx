import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ServicesBento } from './components/ServicesBento';
import { ProductsShowcase } from './components/ProductsShowcase';
import { Methodology } from './components/Methodology';
import { Industries } from './components/Industries';
import { WhyUsAndCta } from './components/WhyUsAndCta';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { WhatsAppButton } from './components/WhatsAppButton';

export function App() {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f]">
      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
      <main>
        <Hero />
        <ProductsShowcase />
        <About />
        <ServicesBento />
        <Methodology />
        <Industries />
        <WhyUsAndCta />
        <ContactSection />
      </main>
      <WhatsAppButton />
      <Footer />
    </div>
  );
}

export default App;
