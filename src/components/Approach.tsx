import { copy } from "../content";
import EstateReview from "./EstateReview";
import { Reveal } from "./UI";

export default function Approach() {
  return (
    <section id="approach" className="approach" aria-labelledby="approach-heading">
      <Reveal className="shell approach-intro">
        <h2 id="approach-heading">{copy.approach.title}</h2>
        <p className="lede">{copy.approach.body}</p>
      </Reveal>
      <EstateReview />
    </section>
  );
}
