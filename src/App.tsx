import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ServicesBento } from './components/ServicesBento';
import { Methodology } from './components/Methodology';
import { Industries } from './components/Industries';
import { WhyUsAndCta } from './components/WhyUsAndCta';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-white text-[#1d1d1f]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ServicesBento />
        <Methodology />
        <Industries />
        <WhyUsAndCta />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
