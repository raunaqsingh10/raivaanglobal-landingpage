import { receive as c } from "../extended";
import { Reveal } from "./UI";

/** What the client holds at the end of an engagement. */
export default function Receive() {
  return (
    <section id="receive" className="receive" aria-labelledby="receive-heading">
      <Reveal className="shell section-head is-single">
        <h2 id="receive-heading">{c.title}</h2>
      </Reveal>
      <Reveal className="shell">
        <ol className="item-grid item-grid-3 receive-grid">
          {c.items.map((item, i) => (
            <li key={item.name}>
              <span className="item-index">{String(i + 1).padStart(2, "0")}</span>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
              <span className="deliverable">{item.deliverable}</span>
            </li>
          ))}
        </ol>
        <p className="section-note is-strong">{c.note}</p>
      </Reveal>
    </section>
  );
}
