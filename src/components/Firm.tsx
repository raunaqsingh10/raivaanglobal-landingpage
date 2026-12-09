import { copy, images } from "../content";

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
      <div className="firm-writing grid gap-8 md:grid-cols-2 lg:grid-cols-[1.12fr_1fr] lg:gap-28">
        <div className="firm-body">
          {copy.firm.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <div className="confidentiality">
          <h3>{copy.firm.confidentiality}</h3>
          <p>{copy.firm.note}</p>
        </div>
      </div>
      <figure className="firm-image overflow-hidden">
        <img
          src={images.heritage}
          srcSet={`${images.heritageSmall} 1000w, ${images.heritage} 1983w`}
          sizes="(max-width: 767px) calc(100vw - 44px), (max-width: 1199px) calc(100vw - 88px), (max-width: 1440px) calc(100vw - 128px), 1312px"
          alt="Hands closing an assessment folio, with a maroon Special Forces badge on a charcoal shirt"
          width="1983"
          height="793"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </figure>
    </section>
  );
}
