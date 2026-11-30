import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustSection } from './components/TrustSection';
import { Services } from './components/Services';
import { HowItWorks } from './components/HowItWorks';
import { WhyChooseUs } from './components/WhyChooseUs';
import { CTASection } from './components/CTASection';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { SERVICE_OPTIONS } from './config/brandConfig';

export default function App() {
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#090909] text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[#D4AF37] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#090909]"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <TrustSection />
          <Services onSelectService={setSelectedService} />
          <HowItWorks />
          <WhyChooseUs />
          <CTASection />
          <FAQ />
          <Contact selectedService={selectedService} />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
