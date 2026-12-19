import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Trust.css";

gsap.registerPlugin(ScrollTrigger);

const RULES = [
  { title: "No real filing", text: "No portal drivers, no FoSCoS login. Outbound POST to government sites is blocked." },
  { title: "No approval words", text: "\"Approved\", \"certified\" and \"compliant\" are filtered out before Sarathi speaks." },
  { title: "No guessing", text: "If facts clash, Sarathi asks twice, then escalates to a human." },
  { title: "One journey only", text: "GST, EPFO and other topics are refused politely." },
  { title: "No LLM maths", text: "Every number and state comes from the rule engine." },
  { title: "Nothing hidden", text: "Every sentence traces back to a clause ID in the audit log." },
];

export default function Trust() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".rule", {
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".rules", start: "top 80%" },
      });
        gsap.from(".promise-line", {
            y: 60,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.25,
            scrollTrigger: { trigger: ".promise", start: "top 90%" },
        });
    }, root);
    return () => ctx.revert();
  }, []);


  return (
    <section className="trust" id="trust" ref={root}>
      <div className="trust-head">
        <p className="eyebrow">TRUST</p>
        <h2 className="trust-title">Red lines we never cross</h2>
      </div>

      <div className="rules">
        {RULES.map((r, i) => (
          <article className="rule" key={r.title}>
            <span className="rule-num">0{i + 1}</span>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
          </article>
        ))}
      </div>

        <div className="promise">
            <p className="promise-line">Sarathi prepares.</p>
            <p className="promise-line">The owner files.</p>
            <p className="promise-line">The authority approves.</p>
        </div>
    </section>
  );
}