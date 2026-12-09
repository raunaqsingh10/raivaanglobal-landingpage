import { copy, stages } from "../content";
import type { OpenDialog } from "../content";
import { Reveal, TextLink, useReveal } from "./UI";

const TICKS = 120;

export default function Methodology({ openDialog }: { openDialog: OpenDialog }) {
  const [ref, visible] = useReveal<HTMLDivElement>(0.3);
  return (
    <section id="methodology" className="methodology" aria-labelledby="methodology-heading">
      <div className="shell">
        <h2 id="methodology-heading" className="sr-only">
          Our methodology
        </h2>
        <Reveal className="method-top">
          <p className="audit-number">{copy.methodology.number}</p>
          <div className="method-side">
            <p className="audit-caption">{copy.methodology.caption}</p>
            <p className="method-body">{copy.methodology.body}</p>
            <TextLink onClick={() => openDialog("methodology")}>{copy.methodology.action}</TextLink>
          </div>
        </Reveal>

        <div ref={ref} className={`method-scale ${visible ? "is-live" : ""}`}>
          <div className="scale-ticks" aria-hidden="true">
            {Array.from({ length: TICKS + 1 }, (_, i) => (
              <i
                key={i}
                className={i % (TICKS / 6) === 0 ? "major" : i % 5 === 0 ? "mid" : ""}
                style={{ left: `${(i / TICKS) * 100}%`, ["--d" as string]: `${i * 6}ms` }}
              />
            ))}
          </div>
          <ol className="scale-stages" aria-label="Six stages of security assurance">
            {stages.map((stage, i) => (
              <li key={stage.name}>
                <span className="stage-index">{String(i + 1).padStart(2, "0")}</span>
                <span className="stage-name">{stage.name}</span>
              </li>
            ))}
          </ol>
        </div>
        <p className="method-note">{copy.methodology.note}</p>
      </div>
    </section>
  );
}
