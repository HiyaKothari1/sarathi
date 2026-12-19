import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Demo.css";

gsap.registerPlugin(ScrollTrigger);

const CHAT = [
  { who: "Owner", text: "Pune mein bakery hai. Turnover lagbhag ek point do crore.", meta: "turnover = 12,000,000 (v1)" },
  { who: "Sarathi", text: "Samajh gaya, 1.2 crore. Abhi Form A Basic Registration banta hai, ₹100 saal ka.", meta: "Gate 4: BASIC_REGISTRATION" },
  { who: "Owner", text: "Haan, packaged cookies Amazon aur Flipkart par bhi jaate hain.", meta: "is_ecommerce_seller = true (v2)" },
  { who: "Sarathi", text: "Phir aapko Central Licence, Form B chahiye. Fee ₹7,500 saal. Nayi checklist yeh rahi.", meta: "Recomputed in < 15 ms" },
  { who: "Sarathi", text: "Yeh sirf draft hai. Approval nahi hai.", meta: "Filter checked, draft watermarked" },
];

export default function Demo() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".msg", { opacity: 0, y: 30 });
      gsap.set(".verdict", { opacity: 0, y: 30 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=2500",
          pin: true,
          scrub: 1,
        },
      });

      CHAT.forEach((_, i) => {
        tl.to(`.msg-${i}`, { opacity: 1, y: 0, duration: 1 });
        if (i === 1) {
          tl.to(".verdict-a", { opacity: 1, y: 0, duration: 0.8 }, "<0.3");
        }
        if (i === 3) {
          tl.to(".verdict-a", { opacity: 0, y: -30, duration: 0.6 }, "<");
          tl.to(".verdict-b", { opacity: 1, y: 0, duration: 0.8 }, "<0.3");
        }
      });
      tl.to({}, { duration: 1 });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="demo" id="demo" ref={root}>
      <div className="demo-left">
        <p className="eyebrow">LIVE SCENARIO</p>
        <h2 className="demo-title">One new fact changes the path</h2>

        <div className="verdict-wrap">
          <div className="verdict verdict-a">
            <span className="verdict-tag">AFTER TURNOVER</span>
            <h3>Form A</h3>
            <p>Basic Registration</p>
            <strong>₹100 / year</strong>
          </div>
          <div className="verdict verdict-b">
            <span className="verdict-tag">AFTER E-COMMERCE FACT</span>
            <h3>Form B</h3>
            <p>Central Licence</p>
            <strong>₹7,500 / year</strong>
          </div>
        </div>
      </div>

      <div className="chat">
        {CHAT.map((m, i) => (
          <div
            key={i}
            className={`msg msg-${i} ${m.who === "Owner" ? "msg-owner" : "msg-bot"}`}
          >
            <span className="msg-who">{m.who}</span>
            <p>{m.text}</p>
            <span className="msg-meta">{m.meta}</span>
          </div>
        ))}
      </div>
     
    </section>
  );
}