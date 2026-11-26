import { allCompanies } from "../data.js";

// "Backed companies" strip from the reference site -> the ST Group companies
export default function LogoStrip() {
  const row = [...allCompanies, ...allCompanies];
  return (
    <section className="logostrip" aria-label="ST Group companies">
      <p className="strip-label">ST Group companies</p>
      <div className="marquee">
        <div className="track">
          {row.map((c, i) => (
            <img key={c.id + i} src={c.logo} alt={i < allCompanies.length ? c.name : ""} />
          ))}
        </div>
      </div>
    </section>
  );
}
