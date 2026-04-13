import HeroBanner from "@/components/HeroBanner";
import About from "@/components/About";
import Services from "@/components/Services";
import Safety from "@/components/Safety";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <HeroBanner />
      <About />
      <Services />
      <Safety />
      <Testimonials />
      <Contact />
    </>
  );
}
