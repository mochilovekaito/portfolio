import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import Marquee from "@/components/ui/Marquee";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Preloader from "@/components/ui/Preloader";
import CustomCursor from "@/components/ui/CustomCursor";
import SpiderWeb from "@/components/ui/SpiderWeb";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Interactive from "@/components/sections/Interactive";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <SpiderWeb />
      {/* scrim: tones the background into a refined backdrop so content stays crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2] bg-background/25"
      />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Interactive />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
