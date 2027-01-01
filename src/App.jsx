import { MotionConfig } from "framer-motion";
import SmoothScrollProvider from "./components/ui/SmoothScrollProvider";
import AmbientBackground from "./components/ui/AmbientBackground";
import CustomCursor from "./components/ui/CustomCursor";
import ScrollProgress from "./components/ui/ScrollProgress";
import CinematicLoader from "./components/ui/CinematicLoader";
import SectionTransition from "./components/ui/SectionTransition";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <div className="relative min-h-screen bg-[#03040a] text-slate-100">
          <CinematicLoader />
          <AmbientBackground />
          <CustomCursor />
          <ScrollProgress />
          <Navbar />

          <main className="relative z-10">
            <Hero />
            <SectionTransition />
            <About />
            <SectionTransition />
            <Skills />
            <SectionTransition />
            <Experience />
            <SectionTransition />
            <Projects />
            <SectionTransition />
            <Contact />
          </main>

          <Footer />
          <ScrollToTop />
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
