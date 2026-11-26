import { asset, timeline, stats, awards, awardPhotos } from "../data.js";
import { CountUp, Reveal } from "./Extras.jsx";

export default function Journey({ onZoom }) {
  return (
    <section id="about" className="section journey">
      <div className="container">
        <div className="journey-grid">
          <Reveal className="journey-story">
            <p className="eyebrow">My Journey</p>
            <h2>From an engineering dropout to five companies</h2>
            <p>
              I left engineering in 2011 and took my first job. By 2013 I knew I
              wanted a different path, and in 2014 I founded Planning Labs. Dezain
              Labs followed in 2019, then trading, real estate and Bandhan.
            </p>
            <p>
              I make content, mentor young founders and train hard, because the
              same discipline runs through all of it.
            </p>

            <div className="stat-row">
              {stats.map((s) => (
                <div key={s.label}>
                  <CountUp to={s.to} />
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <ol className="timeline">
            {timeline.map(([year, label], i) => (
              <Reveal as="li" delay={(i % 4) * 60} key={year + label}>
                <span>{year}</span>
                <p>{label}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="recognition">
          <p className="eyebrow">Recognition</p>
          <h2>Awards &amp; honours</h2>

          <div className="award-photos">
            {awardPhotos.map((p) => (
              <img key={p.src} src={p.src} alt={p.alt} loading="lazy" onClick={() => onZoom(p.src)} />
            ))}
          </div>

          <div className="awards">
            {awards.map((a) => (
              <div className="award" key={a.title}>
                <img src={asset(a.img)} alt={a.title} loading="lazy" onClick={() => onZoom(asset(a.img))} />
                <h4>{a.title}</h4>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
