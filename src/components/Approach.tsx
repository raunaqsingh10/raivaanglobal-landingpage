import { copy, sections } from "../content";
import AssuranceLayer from "./AssuranceLayer";
import { Reveal, RunningHead } from "./UI";

export default function Approach() {
  return (
    <section id="approach" className="approach section" aria-labelledby="approach-heading">
      <div className="shell grid-12">
        <RunningHead index={sections.approach[0]}>{sections.approach[1]}</RunningHead>
        <Reveal className="approach-copy">
          <h2 id="approach-heading">{copy.approach.title}</h2>
          <p className="lede">{copy.approach.body}</p>
        </Reveal>
      </div>
      <AssuranceLayer />
    </section>
  );
}
