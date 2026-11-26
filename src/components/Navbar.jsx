import { useEffect, useState } from "react";
import { useScrollSpy } from "../hooks.js";

const links = [
  ["About", "about"],
  ["Ventures", "ventures"],
  ["Work", "work"],
  ["Contact", "contact"],
];
const ids = links.map(([, id]) => id);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""} ${open ? "open" : ""}`}>
      <a href="#top" className="brand" onClick={() => setOpen(false)}>
        Swapniil <span>Tambe</span>
      </a>

      <nav className="nav-links" aria-label="Primary">
        {links.map(([label, id], i) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? "active" : ""}
            style={{ "--i": i }}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
        <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>Get in Touch ↗</a>
      </nav>

      <button
        className="burger"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span /><span />
      </button>
    </header>
  );
}
