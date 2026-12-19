import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./HowItWorks.css";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { n: "01", title: "Listen", text: "The owner speaks in a Hindi-English mix. Noise is cleaned and speech turns into text live." },
  { n: "02", title: "Read", text: "The owner uploads Aadhaar or PAN, a bill and a NOC. OCR pulls the fields with a confidence score." },
  { n: "03", title: "Ask", text: "Missing or clashing facts become short follow-up questions." },
  { n: "04", title: "Decide", text: "The rule engine, not the LLM, picks Form A, State B, Central B or escalation." },
  { n: "05", title: "Explain", text: "A simple Hinglish answer with clause IDs, spoken back to the owner." },
  { n: "06", title: "Prepare", text: "A document checklist plus a watermarked mock draft." },
  { n: "07", title: "Hand over", text: "A Decision Pack, or an Escalation Brief for the Food Safety Officer." },
];

export default function HowItWorks() {
  const root = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const dist = () => track.current.scrollWidth - window.innerWidth;
      gsap.to(track.current, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="how" id="how" ref={root}>
      <div className="how-head">
        <p className="eyebrow">HOW IT WORKS</p>
        <h2 className="how-title">Sarathi in 7 steps</h2>
      </div>
      <div className="how-track" ref={track}>
        {STEPS.map((s) => (
          <article className="how-card" key={s.n}>
            <span className="how-num">{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}