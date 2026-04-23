import { useEffect } from "react";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import About from "../components/About";
import Services from "../components/Services";
import OurHomes from "../components/OurHomes";
import Team from "../components/Team";
import Testimonials from "../components/Testimonials";
import CareersSection from "../components/CareersSection";
import NewsSection from "../components/NewsSection";
import GetInTouchSection from "../components/GetInTouchSection";
import Contact from "../components/Contact";

export default function HomePage() {
  useEffect(() => {
    document.title =
      "Zamab Care | Longfield House & Respite Care for Children in Ireland";
  }, []);

  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Services />
      <OurHomes />
      <Team />
      <Testimonials />
      <CareersSection />
      <NewsSection />
      <GetInTouchSection />
      <Contact />
    </>
  );
}
