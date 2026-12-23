'use client';

import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import DemoNotice from './components/DemoNotice';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import Hero from './sections/Hero';
import TrustedBy from './sections/TrustedBy';
import About from './sections/About';
import Services from './sections/Services';
import Process from './sections/Process';
import Portfolio from './sections/Portfolio';
import Statistics from './sections/Statistics';
import WhyChooseUs from './sections/WhyChooseUs';
import Testimonials from './sections/Testimonials';
import TechStack from './sections/TechStack';
import CTA from './sections/CTA';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function Home() {
  return (
    <LoadingScreen>
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <DemoNotice />
      <main>
        <Hero />
        <TrustedBy />
        <About />
        <Services />
        <Process />
        <Portfolio />
        <Statistics />
        <WhyChooseUs />
        <Testimonials />
        <TechStack />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </LoadingScreen>
  );
}
