"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import Navbar from "@/components/kiyome/Navbar";
import Hero from "@/components/kiyome/Hero";
import Services from "@/components/kiyome/Services";
import WhyChooseUs from "@/components/kiyome/WhyChooseUs";
import Pricing from "@/components/kiyome/Pricing";
import Process from "@/components/kiyome/Process";
import Testimonials from "@/components/kiyome/Testimonials";
import Gallery from "@/components/kiyome/Gallery";
import CTA from "@/components/kiyome/CTA";
import Footer from "@/components/kiyome/Footer";
import WhatsAppFloat from "@/components/kiyome/WhatsAppFloat";

export default function Home() {
  const revealRef = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={revealRef}>
      <Navbar />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Gallery />
      <Pricing />
      <Process />
      <Testimonials />
      <CTA />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
