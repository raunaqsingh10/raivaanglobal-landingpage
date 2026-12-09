import { copy } from "../content";
import AssuranceDiagram from "./AssuranceDiagram";

export default function Approach() {
  return (
    <section
      id="approach"
      className="approach section-space shell"
      aria-labelledby="approach-heading"
    >
      <div className="approach-intro grid items-start gap-8 lg:grid-cols-[1.38fr_1fr] lg:gap-24">
        <h2 id="approach-heading">{copy.approach.title}</h2>
        <p>{copy.approach.body}</p>
      </div>
      <AssuranceDiagram />
    </section>
  );
}
