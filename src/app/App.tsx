import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { Services } from './components/Services';
import { About } from './components/About';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { CTASection } from './components/CTASection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <Hero />
      <TrustStrip />
      <Services />
      <About />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <CTASection />
      <Contact />
      <Footer />
    </div>
  );
}
