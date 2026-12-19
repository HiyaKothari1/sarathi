import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Stats from "./components/Stats";
import HowItWorks from "./components/HowItWorks";
import Journey from "./components/Journey";
import Demo from "./components/Demo";
import Trust from "./components/Trust";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <main>
      <Hero />
      <Problem />
      <Stats />
      <HowItWorks />
      <Journey />
      <Demo />
      <Trust />
      <Footer />
    </main>
  );
}