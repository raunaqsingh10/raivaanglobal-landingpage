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
      <h2 id="methodology-heading" className="sr-only">
        Our methodology
      </h2>
      <div className="method-grid grid gap-9 md:grid-cols-[1.1fr_1fr] lg:grid-cols-[1.4fr_1fr]">
        <div className="method-figure">
          <div className="audit-number">{copy.methodology.number}</div>
          <p className="audit-caption">{copy.methodology.caption}</p>
        </div>
        <div className="method-summary">
          <p>{copy.methodology.body}</p>
          <TextLink onClick={() => openDialog("methodology")}>
            {copy.methodology.action}
          </TextLink>
          <p className="method-note">{copy.methodology.note}</p>
        </div>
      </div>
      <ol
        className="method-stages grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 lg:grid-cols-6"
        aria-label="Six stages of security assurance"
      >
        {stages.map((stage) => (
          <li key={stage.name}>{stage.name}</li>
        ))}
      </ol>
    </section>
  );
}
