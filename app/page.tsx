import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingCTA from "@/components/ui/FloatingCTA";
import CtaBlock from "@/components/ui/CtaBlock";
import Hero from "@/components/sections/Hero";
import EmergencyBand from "@/components/sections/EmergencyBand";
import Services from "@/components/sections/Services";
import Emergency from "@/components/sections/Emergency";
import WhyUs from "@/components/sections/WhyUs";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import Contact from "@/components/sections/Contact";
import SeoSection from "@/components/sections/SeoSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <EmergencyBand />
      <Services />
      <CtaBlock title="Not sure which service you need?" subtitle="Tell us your problem — we'll diagnose it free and recommend the right fix. No obligation." variant="yellow" />
      <Emergency />
      <WhyUs />
      <Process />
      <CtaBlock title="Ready to get your problem fixed today?" subtitle="Join 500+ satisfied clients. Free quote, 60-min response, pay after completion." variant="dark" />
      <Testimonials />
      <Pricing />
      <Contact />
      <SeoSection />
      <Footer />
      <FloatingCTA />
    </>
  );
}
