import { useEffect, useState } from "react";
import { asset, roles } from "../data.js";
import { magnet } from "../hooks.js";

export default function Hero() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 250);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="top" className={`hero ${ready ? "ready" : ""}`}>
      <div className="hero-text">
        <p className="eyebrow fade d1">Founder &amp; CEO, Planning Labs</p>

        <h1 className="hero-title">
          <span className="line"><span>Dr. Swapniil</span></span>
          <span className="line"><span>A. Tambe<i>.</i></span></span>
        </h1>

        <p className="hero-roles fade d2">{roles.join("  ·  ")}</p>
        <p className="lead fade d2">
          I build companies in events, design, weddings and trade, and I started
          with one idea: make every brand experience worth remembering.
        </p>

        <div className="hero-btns fade d3">
          <a href="#ventures" className="btn" {...magnet}>Explore My Ventures</a>
          <a href="#contact" className="btn ghost" {...magnet}>Get in Touch</a>
        </div>
      </div>

      <figure className="hero-portrait fade d4">
        <div className="portrait-frame">
          <img src={asset("swapimgs/front.png")} alt="Dr. Swapniil A. Tambe" />
        </div>
        {/* <figcaption>
          <b>Chairman</b> ST Group
        </figcaption> */}
      </figure>

      <a href="#ventures" className="scroll-hint" aria-label="Scroll to ventures">
        <i /> Scroll
      </a>
    </section>
  );
}
