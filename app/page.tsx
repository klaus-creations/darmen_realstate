"use client";

import AboutUs from "@/components/home/AboutUs";
import Hero from "@/components/home/Hero";
import PropertyGrid from "@/components/home/PropertyGrid";
import Showcase from "@/components/home/Showcase";
import Testimonials from "@/components/home/Testimonials";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Process from "@/components/Process";
import ServicesPage from "@/components/ServicesPage";
import AgentsPage from "@/components/AgentsPage";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  const handleNavigate = (page: string) => {
    console.log(`Navigating to ${page}`);
    // In a real app, this might use router.push or scroll to section
  };

  return (
    <div className="container mx-auto space-y-32 animate-in fade-in duration-700 pt-32">
      <section id="hero">
        <Hero />
      </section>

      <section id="services">
        <ServicesPage />
      </section>

      <section id="why-choose-us">
        <WhyChooseUs />
      </section>

      <section id="properties">
        <PropertyGrid />
      </section>

      <section id="process">
        <Process />
      </section>

      <section id="about">
        <AboutUs />
      </section>

      <section id="showcase">
        <Showcase />
      </section>

      <section id="agents">
        <AgentsPage />
      </section>

      <section id="testimonials">
        <Testimonials />
      </section>

      <section id="contact">
        <CTASection onNavigate={handleNavigate} />
      </section>
    </div>
  );
}
