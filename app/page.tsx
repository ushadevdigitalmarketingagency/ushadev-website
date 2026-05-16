import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Founders from '@/components/sections/Founders';
import Approach from '@/components/sections/Approach';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import Pricing from '@/components/sections/Pricing';
import Blogs from '@/components/sections/Blogs';
import Contact from '@/components/sections/Contact';
import Navbar from '@/components/Navbar';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Script from 'next/script';

export default function Home() {
  return (
    <main className="relative flex flex-col min-h-screen overflow-hidden">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Founders />
      <Approach />
      <WhyChooseUs />
      <Pricing />
      <Blogs />
      <Contact />
      <FloatingWhatsApp />
    </main>
  );
}
