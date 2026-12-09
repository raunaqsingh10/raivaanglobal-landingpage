import { copy, images, sections } from "../content";
import { Reveal, SectionLabel } from "./UI";

export default function Firm() {
  return (
    <section id="firm" className="firm" aria-labelledby="firm-heading">
      <div className="firm-band">
        <img
          src={images.firm.src}
          srcSet={`${images.firm.small} 900w, ${images.firm.src} ${images.firm.width}w`}
          sizes="100vw"
          alt="An adviser's hands close a grey folio on a dark stone table"
          width={images.firm.width}
          height={images.firm.height}
          loading="lazy"
          decoding="async"
        />
        <Reveal className="shell firm-title">
          <SectionLabel index={sections.firm[0]}>{sections.firm[1]}</SectionLabel>
          <h2 id="firm-heading" className="display-2">
            Special Forces experience.
            <br />
            <em>A culture of discretion.</em>
          </h2>
        </Reveal>
      </div>
      <div className="shell firm-grid">
        <Reveal className="firm-body">
          {copy.firm.paragraphs.map((text, i) => (
            <p key={text} className={i === 0 ? "lede" : undefined}>
              {text}
            </p>
          ))}
        </Reveal>
        <Reveal className="confidentiality">
          <span className="seal" aria-hidden="true">
            <svg viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="30" />
              <circle cx="32" cy="32" r="24" />
              <path d="M26 30v-5a6 6 0 0 1 12 0v5M24 30h16v13H24zM32 35v3" />
            </svg>
          </span>
          <h3>{copy.firm.confidentiality}</h3>
          <p>{copy.firm.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
