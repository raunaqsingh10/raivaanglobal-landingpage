import { artwork, copy } from "../content";

export default function Firm() {
  return (
    <section
      id="firm"
      className="firm section-space shell"
      aria-labelledby="firm-heading"
    >
      <h2 id="firm-heading">
        Special Forces experience.
        <br />A culture of discretion.
      </h2>
      <figure className="firm-image overflow-hidden">
        <img
          src={artwork.planning.src}
          srcSet={`${artwork.planning.small} 800w, ${artwork.planning.src} 1254w`}
          sizes="(max-width: 767px) calc(100vw - 44px), (max-width: 1023px) calc(100vw - 88px), (max-width: 1440px) 40vw, 525px"
          alt="An adviser's hand rests on a folded architectural drawing, with room dimensions, doors and a staircase visible in the close study"
          width={artwork.planning.width}
          height={artwork.planning.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </figure>
      <div className="firm-body">
        {copy.firm.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      <div className="confidentiality">
        <h3>{copy.firm.confidentiality}</h3>
        <p>{copy.firm.note}</p>
      </div>
    </section>
  );
}
