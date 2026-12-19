import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./CursorTrail.css";

const ITEMS = [
  "ek crore assi lakh",
  "₹7,500",
  "Form A",
  "derh crore",
  "Central B",
  "₹100",
  "FoSCoS",
  "dhai crore",
  "State Licence",
  "pandra lakh",
  "Basic Registration",
  "Haan, samajh gaya",
];

export default function CursorTrail() {
  const box = useRef(null);

  useEffect(() => {
    const el = box.current;
    const hero = el.parentElement;
    let last = { x: 0, y: 0 };
    let i = 0;

    const onMove = (e) => {
      const rect = hero.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) return;

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (Math.hypot(x - last.x, y - last.y) < 110) return;
      last = { x, y };

      const tag = document.createElement("span");
      tag.className = "trail-item";
      tag.textContent = ITEMS[i++ % ITEMS.length];
      tag.style.left = x + "px";
      tag.style.top = y + "px";
      el.appendChild(tag);

      gsap.set(tag, { xPercent: -50, yPercent: -50 });
      gsap.fromTo(
        tag,
        { scale: 0.6, opacity: 0, rotate: gsap.utils.random(-8, 8) },
        { scale: 1, opacity: 1, duration: 0.35, ease: "power3.out" }
      );
      gsap.to(tag, {
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        delay: 0.7,
        ease: "power2.in",
        onComplete: () => tag.remove(),
      });
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return <div className="trail" ref={box} aria-hidden="true" />;
}