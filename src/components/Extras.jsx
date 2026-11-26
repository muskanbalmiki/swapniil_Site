import { useEffect, useState } from "react";
import { useInView } from "../hooks.js";

// Scroll progress bar at the very top
export function Progress() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setW(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="progress" style={{ width: `${w}%` }} />;
}

export function ToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      className={`to-top ${show ? "show" : ""}`}
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      ↑
    </button>
  );
}

// Fades + lifts its children in when scrolled into view
export function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const [ref, seen] = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal ${seen ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Image that falls back to `fallback` if the file is missing
export function Photo({ src, alt, fallback, className = "", onZoom }) {
  const [bad, setBad] = useState(false);
  if (bad || !src) return <div className={`photo photo-fallback ${className}`}>{fallback}</div>;
  return (
    <div className={`photo ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setBad(true)}
        onClick={onZoom ? () => onZoom(src) : undefined}
        style={onZoom ? { cursor: "zoom-in" } : undefined}
      />
    </div>
  );
}

// Number that counts up when visible
export function CountUp({ to }) {
  const [ref, seen] = useInView(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let raf, start;
    const step = (t) => {
      start ??= t;
      const p = Math.min((t - start) / 1400, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return <strong ref={ref}>{n}+</strong>;
}
