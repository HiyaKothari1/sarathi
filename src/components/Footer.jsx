import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Footer.css";

gsap.registerPlugin(ScrollTrigger);

const TEAM = [
  "Himadri Mondal",
  "Hiya Kothari",
  "Anushka Indoria",
  "Anvesha Saraswat",
  "Apurva Dhondage",
];

export default function Footer() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".footer-big span", {
        yPercent: 110,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.15,
        scrollTrigger: { trigger: ".footer-big", start: "top 85%" },
      });
      gsap.from(".footer-bottom", {
        opacity: 0,
        y: 30,
        duration: 1,
        scrollTrigger: { trigger: ".footer-bottom", start: "top 95%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer" ref={root}>
      <h2 className="footer-big">
        <span>Aap bolo.</span>
        <span className="accent">Hum raasta batayenge.</span>
      </h2>

      <div className="footer-bottom">
        <div>
          <p className="footer-label">TEAM SOVEREIGN YIELD</p>
          <p className="footer-team">{TEAM.join("  |  ")}</p>
          <p className="footer-event">
            EY Techathon 7.0  |  PS-3: Voice-first Government Interface Navigator
          </p>
        </div>
        <p className="footer-note">
          All businesses and figures shown are fictional. Numbers marked as
          targets are design goals, not yet measured. Regulatory figures will
          be re-checked against the Gazette before the live demo. Sarathi
          never files anything with the government.
        </p>
      </div>
    </footer>
  );
}