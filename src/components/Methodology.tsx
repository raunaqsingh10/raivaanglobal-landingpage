import { copy, stages } from "../content";
import type { OpenDialog } from "../content";
import { TextLink } from "./UI";

export default function Methodology({
  openDialog,
}: {
  openDialog: OpenDialog;
}) {
  return (
    <section
      id="methodology"
      className="methodology shell"
      aria-labelledby="methodology-heading"
    >
      <h2 id="methodology-heading" className="method-heading">
        Our methodology
      </h2>
      <div className="method-grid grid gap-9 md:grid-cols-[1.1fr_1fr] lg:grid-cols-[1.4fr_1fr]">
        <div className="method-figure">
          <div className="audit-number">{copy.methodology.number}</div>
          <p className="audit-caption">{copy.methodology.caption}</p>
          <p className="method-note">{copy.methodology.note}</p>
        </div>
        <div className="method-summary">
          <p>{copy.methodology.body}</p>
          <TextLink onClick={() => openDialog("methodology")}>
            {copy.methodology.action}
          </TextLink>
        </div>
      </div>
      <ol
        className="method-stages grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
        aria-label="Six stages of security assurance"
      >
        {stages.map((stage, index) => (
          <li key={stage.name}>
            <span className="stage-index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{stage.name}</h3>
            <p>{stage.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
