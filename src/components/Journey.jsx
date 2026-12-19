import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Journey.css";

gsap.registerPlugin(ScrollTrigger);

const TIERS = [
  {
    name: "Basic Registration",
    form: "Form A",
    range: "Up to ₹1.5 Crore",
    fee: "₹100 / year",
    note: "For small food businesses selling in one state.",
  },
  {
    name: "State Licence",
    form: "Form B",
    range: "₹1.5 Crore to ₹50 Crore",
    fee: "₹2,000 to 5,000 / year",
    note: "One state only. Also applies above 100 kg a day of production.",
  },
  {
    name: "Central Licence",
    form: "Form B",
    range: "Above ₹50 Crore",
    fee: "₹7,500 / year",
    note: "Needed at any turnover for import-export, multi-state and e-commerce sellers.",
  },
];

export default function Journey() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".tier", {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: { trigger: ".tiers", start: "top 80%" },
      });
      gsap.from(".journey-callout", {
        opacity: 0,
        y: 30,
        duration: 1,
        scrollTrigger: { trigger: ".journey-callout", start: "top 90%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="journey" id="journey" ref={root}>
      <p className="eyebrow">THE JOURNEY</p>
      <h2 className="journey-title">
        One journey, done deeply: FSSAI registration on FoSCoS
      </h2>

      <div className="tiers">
        {TIERS.map((t) => (
          <article className="tier" key={t.name}>
            <span className="tier-form">{t.form}</span>
            <h3>{t.name}</h3>
            <p className="tier-range">{t.range}</p>
            <p className="tier-fee">{t.fee}</p>
            <p className="tier-note">{t.note}</p>
          </article>
        ))}
      </div>
      <br />  <br /> <br />  

      <div className="journey-callout">
        <p>
          A ₹1.2 Cr bakery is <strong>Basic</strong>. The same bakery selling
          on Amazon needs a <strong>Central Licence</strong>. Turnover alone
          does not decide the tier, and the rules changed on 1 April 2026.
        </p>
      </div>
    </section>
  );
}