import Nav from "@/components/nav";
import HeroSection from "@/components/hero-section";
import MarqueeBar from "@/components/marquee-bar";
import ObjectsSection from "@/components/objects-section";
import MakingSection from "@/components/making-section";
import AboutSection from "@/components/about-section";
import ContactSection from "@/components/contact-section";
import SiteFooter from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <Nav />
      <HeroSection />
      <MarqueeBar />
      <ObjectsSection />
      <MakingSection />
      <AboutSection />
      <ContactSection />
      <SiteFooter />
    </>
  );
}
