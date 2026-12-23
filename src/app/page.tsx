import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { RevealObserver } from "@/components/RevealObserver";
import { SkipLink } from "@/components/ui/SkipLink";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Groups } from "@/components/sections/Groups";
import { Nutrition } from "@/components/sections/Nutrition";
import { Activities } from "@/components/sections/Activities";
import { Transportation } from "@/components/sections/Transportation";
import { Gallery } from "@/components/sections/Gallery";
import { Parents } from "@/components/sections/Parents";
import { Documents } from "@/components/sections/Documents";
import { Contacts } from "@/components/sections/Contacts";

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <SkipLink />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Groups />
        <Nutrition />
        <Activities />
        <Transportation />
        <Gallery />
        <Parents />
        <Documents />
        <Contacts />
      </main>
      <Footer year={year} />
      <FloatingWhatsApp />
      <RevealObserver />
    </>
  );
}
