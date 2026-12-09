import { copy, sections } from "../content";
import AssuranceLayer from "./AssuranceLayer";
import { Reveal, SectionLabel } from "./UI";

export default function Approach() {
  return (
    <section
      id="approach"
      className="approach section-space"
      aria-labelledby="approach-heading"
    >
      <Reveal className="shell approach-intro">
        <SectionLabel index={sections.approach[0]}>
          {sections.approach[1]}
        </SectionLabel>
        <h2 id="approach-heading" className="display-2">
          Having security and knowing it works are{" "}
          <em>two different things.</em>
        </h2>
        <p className="lede">{copy.approach.body}</p>
      </Reveal>
      <AssuranceLayer />
    </section>
  );
}
