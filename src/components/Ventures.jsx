import { ventures, alsoInGroup } from "../data.js";
import { Photo, Reveal } from "./Extras.jsx";

function Feature({ v, i }) {
  const n = String(i + 1).padStart(2, "0");
  return (
    <Reveal as="article" className={`feature ${i === 0 ? "flagship" : ""} ${i % 2 === 0 ? "" : "flip"}`}>
      <div className="feature-text">
        <p className="eyebrow">{n} / {v.kind}</p>
        <h3>{v.name}</h3>
        {v.text.map((t, k) => <p key={k}>{t}</p>)}
        <a className="link-arrow" href={v.href} {...(v.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
          {v.cta} <span>↗</span>
        </a>
      </div>
      <Photo
        src={v.photo}
        alt={v.name}
        className="feature-photo"
        fallback={<img src={v.logo} alt={`${v.name} logo`} />}
      />
    </Reveal>
  );
}

export default function Ventures() {
  return (
    <section id="ventures" className="section ventures">
      <div className="container">
        <Reveal>
          <p className="eyebrow">My Ventures</p>
          <h2>Companies I have built</h2>
        </Reveal>

        {ventures.map((v, i) => <Feature key={v.id} v={v} i={i} />)}

        <Reveal className="also">
          <p className="eyebrow">Also in the group</p>
          <div className="also-grid">
            {alsoInGroup.map((c) => (
              <div className="also-card" key={c.id}>
                <div className="also-logo"><img src={c.logo} alt={`${c.name} logo`} /></div>
                <div>
                  <h4>{c.name}</h4>
                  <span className="tag">{c.kind}</span>
                  <p>{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
