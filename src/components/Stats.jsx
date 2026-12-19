import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Stats.css";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { from: 0, value: 780, prefix: "", suffix: " ms", decimals: 0, label: "voice reply starts (plain pipeline: 2,650 ms)" },
  { from: 0, value: 12.88, prefix: "₹", suffix: "", decimals: 2, label: "cost per full journey (12 min, 4 documents)" },
  { from: 100, value: 0, prefix: "", suffix: "%", decimals: 0, label: "false approvals allowed" },
  { from: 0, value: 15, prefix: "< ", suffix: " ms", decimals: 0, label: "rule re-check after a fact changes" },
];

const fmt = (v, s) => s.prefix + v.toFixed(s.decimals) + s.suffix;

export default function Stats() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".stat", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: { trigger: ".stats-grid", start: "top 80%" },
      });

      gsap.utils.toArray(".stat-num").forEach((el, i) => {
        const s = STATS[i];
        const obj = { v: s.from };
        gsap.to(obj, {
          v: s.value,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: { trigger: ".stats-grid", start: "top 80%" },
          onUpdate: () => {
            el.textContent = fmt(obj.v, s);
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="stats" ref={root}>
      <p className="eyebrow">BY THE NUMBERS</p>
      <div className="stats-grid">
        {STATS.map((s, i) => (
          <div className="stat" key={i}>
            <div className="stat-num">{fmt(s.from, s)}</div>
            <p className="stat-label">{s.label}</p>
          </div>
        ))}
      </div>
      <p className="stats-note">
        These are design targets, not yet measured. Measured results come
        after our evaluation run.
      </p>
    </section>
  );
}