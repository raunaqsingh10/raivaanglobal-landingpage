import { copy, images } from "../content";
import { firmRoles } from "../extended";
import { Reveal } from "./UI";

export default function Firm() {
  return (
    <section id="firm" className="firm" aria-labelledby="firm-heading">
      <div className="shell firm-grid">
        <Reveal as="figure" className="firm-image">
          <img
            src={images.shoulder.src}
            srcSet={`${images.shoulder.small} 800w, ${images.shoulder.src} ${images.shoulder.width}w`}
            sizes="(max-width: 1023px) 100vw, 40vw"
            alt="The Special Forces shoulder title on a dark field uniform, in low light"
            width={images.shoulder.width}
            height={images.shoulder.height}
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
          <ul className="roles">
            {firmRoles.roles.map((r) => (
              <li key={r.name}>
                <span className="role-name">{r.name}</span>
                <span>{r.text}</span>
              </li>
            ))}
          </ul>
          <p className="roles-note">{firmRoles.partners}</p>
          <div className="confidentiality">
            <h3>{copy.firm.confidentiality}</h3>
            <p>{copy.firm.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
