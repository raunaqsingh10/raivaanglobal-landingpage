import { independence as c } from "../extended";
import { Reveal } from "./UI";

/** The client's providers each own a part; RAIVAN verifies the whole. */
export default function Independence() {
  return (
    <section id="independence" className="independence" aria-labelledby="independence-heading">
      <Reveal className="shell section-head">
        <h2 id="independence-heading">{c.title}</h2>
        <p className="lede">{c.body}</p>
      </Reveal>
      <Reveal className="shell">
        <div className="whole">
          <div className="whole-raivan">
            <span className="whole-name">RAIVAN</span>
            <span className="whole-role">{c.raivan}</span>
          </div>
          <ul className="whole-providers" aria-label="Your existing providers">
            {c.providers.map((p) => (
              <li key={p.name}>
                <span className="whole-name">{p.name}</span>
                <span className="whole-role">{p.role}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="commitments">
          <ul>
            {c.commitments.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="commitments-close">{c.close}</p>
        </div>
        <p className="section-note">{c.note}</p>
      </Reveal>
    </section>
  );
}
