import { copy, images } from "../content";
import { Reveal } from "./UI";

export default function Firm() {
  return (
    <section id="firm" className="firm" aria-labelledby="firm-heading">
      <div className="shell firm-grid">
        <Reveal as="figure" className="firm-image">
          <img
            src={images.planning.src}
            srcSet={`${images.planning.small} 800w, ${images.planning.src} ${images.planning.width}w`}
            sizes="(max-width: 1023px) 100vw, 46vw"
            alt="An adviser's hand rests on a folded architectural drawing, with room dimensions, doors and a staircase visible in the close study"
            width={images.planning.width}
            height={images.planning.height}
            loading="lazy"
            decoding="async"
          />
        </Reveal>
        <Reveal className="firm-text">
          <h2 id="firm-heading">
            Special Forces experience.
            <br />A culture of discretion.
          </h2>
          <div className="firm-body">
            {copy.firm.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <div className="confidentiality">
            <h3>{copy.firm.confidentiality}</h3>
            <p>{copy.firm.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
