import { verify as c } from "../extended";
import { Reveal } from "./UI";

/** How RAIVAN tests: performance, not presence. */
export default function Verify() {
  return (
    <section id="verify" className="verify" aria-labelledby="verify-heading">
      <Reveal className="shell section-head">
        <h2 id="verify-heading">{c.title}</h2>
        <p className="lede">{c.body}</p>
      </Reveal>
      <Reveal className="shell">
        <ol className="item-grid item-grid-4">
          {c.items.map((item, i) => (
            <li key={item.name}>
              <span className="item-index">{String(i + 1).padStart(2, "0")}</span>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
      <Reveal className="shell chain-block">
        <h3 className="chain-title">{c.chainTitle}</h3>
        <ol className="chain" aria-label="The protective response">
          {c.chain.map((step) => (
            <li key={step.name}>
              <span className="chain-name">{step.name}</span>
              <span className="chain-text">{step.text}</span>
            </li>
          ))}
        </ol>
        <div className="chain-groups" aria-hidden="true">
          <span>{c.chainGroups[0]}</span>
          <span>{c.chainGroups[1]}</span>
        </div>
        <p className="chain-note">{c.chainNote}</p>
      </Reveal>
    </section>
  );
}
