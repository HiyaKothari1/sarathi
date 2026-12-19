import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./Hero.css";
import CursorTrail from "./CursorTrail";

export default function Hero() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".word-inner", {
        yPercent: 110,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.15,
        delay: 0.2,
      });
      gsap.from(".fade", {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power3.out",
        stagger: 0.1,
        delay: 0.8,
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={root}>
      <nav className="nav fade">
        <span className="logo">Sarathi</span>
        <div className="links">
          <a href="#journey">Journey</a>
          <a href="#how">How it works</a>
          <a href="#trust">Trust</a>
        </div>
        <a className="btn" href="#demo">Try the demo ↗</a>
      </nav>

      <h1 className="word word-tl">
        <span className="word-inner">SARATHI</span>
      </h1>

      <div className="hero-info fade">
        <p>
          Aap bolo. Hum raasta batayenge. A voice assistant that finds the
          right FSSAI path for your food business, in Hindi-English.
        </p>
        <a className="btn" href="#how">See how it works ↗</a>
      </div>

      <div className="word word-br" aria-hidden="true">
        <span className="word-inner">BOLO</span>
      </div>
    </section>
  );
}