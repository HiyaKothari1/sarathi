import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Problem.css";

gsap.registerPlugin(ScrollTrigger);

const TEXT =
  "A small food business owner must pick the right FSSAI path. They speak Hinglish and think in lakh and crore. Government portals speak legal English. One wrong pick means rework or a rejected form.";

export default function Problem() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".reveal-word", {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: {
          trigger: ".problem-text",
          start: "top 80%",
          end: "bottom 40%",
          scrub: true,
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="problem" ref={root}>
      <p className="eyebrow">THE PROBLEM</p>
      <p className="problem-text">
        {TEXT.split(" ").map((w, i) => (
          <span key={i} className="reveal-word">
            {w}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}