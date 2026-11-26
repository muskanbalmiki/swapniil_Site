import { asset, culture } from "../data.js";
import { Reveal } from "./Extras.jsx";

export default function Giving({ onZoom }) {
  return (
    <section className="section giving">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Beyond business</p>
          <h2>Culture &amp; giving back</h2>
        </Reveal>
        <div className="giving-grid">
          {culture.map((c, i) => (
            <Reveal as="article" className="giving-card" delay={i * 90} key={c.title}>
              <img src={asset(c.img)} alt={c.alt} loading="lazy" onClick={() => onZoom(asset(c.img))} />
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
