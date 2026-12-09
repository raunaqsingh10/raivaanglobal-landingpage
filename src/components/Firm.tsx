import { copy, images, sections } from "../content";
import { Reveal, RunningHead } from "./UI";

export default function Firm() {
  return (
    <section id="firm" className="firm section" aria-labelledby="firm-heading">
      <div className="shell grid-12">
        <RunningHead index={sections.firm[0]}>{sections.firm[1]}</RunningHead>
        <Reveal className="firm-heading">
          <h2 id="firm-heading">
            Special Forces experience.
            <br />A culture of discretion.
          </h2>
        </Reveal>
        <Reveal as="figure" className="firm-image">
          <img
            src={images.planning.src}
            srcSet={`${images.planning.small} 800w, ${images.planning.src} ${images.planning.width}w`}
            sizes="(max-width: 1023px) 100vw, 40vw"
            alt="An adviser's hand rests on a folded architectural drawing, with room dimensions, doors and a staircase visible in the close study"
            width={images.planning.width}
            height={images.planning.height}
            loading="lazy"
            decoding="async"
          />
        </Reveal>
        <Reveal className="firm-text">
          {copy.firm.paragraphs.map((text, i) => (
            <p key={text} className={i === 0 ? "lede" : undefined}>
              {text}
            </p>
          ))}
          <div className="confidentiality">
            <h3>{copy.firm.confidentiality}</h3>
            <p>{copy.firm.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
