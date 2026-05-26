"use client";
import AboutSection from "@/components/home/Aboutsection";
import BrandBanner from "@/components/home/Brandbanner";
import ClientsSection from "@/components/home/Clientssection";
import ContactSection from "@/components/home/Contactsection";
import CoreServices from "@/components/home/Coreservices";
import FaqSection from "@/components/home/Faqsection";
import HeroSection from "@/components/home/Herosection";
import HomeLayout from "@/components/home/homeBg";
import ProcessSection from "@/components/home/Processsection";
import WhyUs from "@/components/home/Whyus";
export default function HomePage() {
  return (
    <HomeLayout>
      <HeroSection />
      <AboutSection />
      <ClientsSection />
      <WhyUs />
      <BrandBanner />
      <CoreServices />
      <ProcessSection />
      <FaqSection />
      <ContactSection />
    </HomeLayout>
  );
}
