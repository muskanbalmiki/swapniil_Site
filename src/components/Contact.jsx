import { useState } from "react";
import { WHATSAPP_NUMBER, asset, enquiryRoutes, socials } from "../data.js";
import { Reveal } from "./Extras.jsx";

const wa = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", topic: "Project enquiry", message: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const text = `Hi Swapniil, I'm ${f.name} (${f.email}).\nTopic: ${f.topic}\n\n${f.message}`;
    window.open(wa(text), "_blank", "noopener");
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Get in Touch</p>
          <h2>Let’s build something together</h2>
        </Reveal>

        <div className="contact-grid">
          <Reveal className="routes">
            {enquiryRoutes.map((r) => (
              <a className="route" key={r.id} href={wa(r.msg)} target="_blank" rel="noreferrer">
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
                <span className="route-go">↗</span>
              </a>
            ))}

            <div className="socials">
              {socials.map((s) => (
                <a key={s.alt} href={s.href} target="_blank" rel="noreferrer" aria-label={s.alt}>
                  <img src={asset(s.icon)} alt="" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal as="form" className="form" onSubmit={submit} delay={100}>
            <label>Your name<input required value={f.name} onChange={set("name")} /></label>
            <label>Email<input required type="email" value={f.email} onChange={set("email")} /></label>
            <label>
              I’m getting in touch about
              <select value={f.topic} onChange={set("topic")}>
                <option>Project enquiry</option>
                <option>Agency partnership</option>
                <option>Something else</option>
              </select>
            </label>
            <label>Message<textarea required rows="4" value={f.message} onChange={set("message")} /></label>
            <button className="btn" type="submit">Send on WhatsApp</button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
