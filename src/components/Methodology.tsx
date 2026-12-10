import { copy, stages } from "../content";
import type { OpenDialog } from "../content";
import { Reveal, TextLink, useReveal } from "./UI";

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

        {/* The six stages as one sequence: a line that runs through them in order. */}
        <div ref={ref} className={`method-track ${visible ? "is-live" : ""}`}>
          <ol className="track-stages" aria-label="Six stages of security assurance">
            {stages.map((stage, i) => (
              <li key={stage.name} style={{ ["--i" as string]: i }}>
                <span className="track-node" aria-hidden="true" />
                <span className="stage-index">{String(i + 1).padStart(2, "0")}</span>
                <span className="stage-name">{stage.name}</span>
                <span className="stage-text">{stage.description}</span>
              </li>
            ))}
          </ol>
        </div>
        <p className="method-note">{copy.methodology.note}</p>
      </div>
    </section>
  );
}
