import { work } from "../data.js";
import { Photo, Reveal } from "./Extras.jsx";

export default function Work({ onZoom }) {
  return (
    <section id="work" className="section work">
      <div className="container">
        <Reveal className="head-row">
          <div>
            <p className="eyebrow">Selected Work</p>
            <h2>Projects delivered by Planning Labs</h2>
          </div>
          <a className="link-arrow" href="#contact">Start a project <span>↗</span></a>
        </Reveal>

        <div className="work-grid">
          {work.map((w, i) => (
            <Reveal as="article" className="work-card" delay={i * 90} key={w.title}>
              <Photo
                src={w.photo}
                alt={`${w.client}: ${w.title}`}
                onZoom={onZoom}
                className="work-photo"
                fallback={<span className="mono">{w.client.slice(0, 2).toUpperCase()}</span>}
              />
              <p className="eyebrow">{w.client}</p>
              <h3>{w.title}</h3>
              <p>{w.scope}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
