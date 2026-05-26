import ContactSection from "@/components/home/Contactsection";
import Brand from "@/components/service/Brand";
import DesignAndBranding from "@/components/service/DesignAndBranding";
import Growth from "@/components/service/Growth";
import QuoteSection from "@/components/service/Quotesection";
import ServiceBG from "@/components/service/ServiceBG";
import ServiceHero from "@/components/service/Servicehero";
import WhatWeDo from "@/components/service/Whatwedo";

export default function ServicePage() {
  return (
    <>
    <ServiceBG>
      <ServiceHero />
      <WhatWeDo />
      <DesignAndBranding />
      <Growth />
      <Brand />
      <QuoteSection />
    </ServiceBG>
    <ContactSection />
    </>
  );
}