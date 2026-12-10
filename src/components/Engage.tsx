import { engage as c } from "../extended";
import { Reveal } from "./UI";

/** The three engagement models and what an annual partnership adds. */
export default function Engage() {
  return (
    <section id="engage" className="engage" aria-labelledby="engage-heading">
      <Reveal className="shell section-head">
        <h2 id="engage-heading">{c.title}</h2>
        <p className="lede">{c.body}</p>
      </Reveal>
      <Reveal className="shell">
        <ol className="item-grid item-grid-3 models">
          {c.models.map((m, i) => (
            <li key={m.name}>
              <span className="item-index">{String(i + 1).padStart(2, "0")}</span>
              <h3>{m.name}</h3>
              <p>{m.text}</p>
            </li>
          ))}
        </ol>
        <div className="partnership">
          <h3 className="partnership-title">{c.partnershipTitle}</h3>
          <ul className="partnership-list">
            {c.partnership.map((p) => (
              <li key={p.name}>
                <span className="partnership-name">{p.name}</span>
                <span>{p.text}</span>
              </li>
            ))}
            <li className="incident">
              <span className="incident-value">{c.incident.value}</span>
              <span>{c.incident.text}</span>
            </li>
          </ul>
        </div>
        <p className="section-note">{c.note}</p>
      </Reveal>
    </section>
  );
}
