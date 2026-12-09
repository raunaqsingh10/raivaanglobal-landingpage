import { artwork, copy } from "../content";
import { TextLink } from "./UI";

export default function Hero() {
  return (
    <section
      className="hero shell grid items-center lg:grid-cols-[1fr_1.08fr]"
      aria-labelledby="hero-heading"
    >
      <div className="hero-copy">
        <h1 id="hero-heading">
          Your independent
          <br className="hidden sm:block" /> security advisers.
        </h1>
        <p className="hero-description">{copy.hero.body}</p>
        <TextLink href="#approach">{copy.hero.action}</TextLink>
      </div>
      <figure
        className="hero-art overflow-hidden"
        role="img"
        aria-label="A curved Special Forces shoulder title on charcoal fabric, residential grounds seen from above, and fine architectural drawing lines emerging from shadow"
      >
        {([
          ["shoulder", artwork.shoulder],
          ["aerial", artwork.aerial],
          ["drawing", artwork.drawing],
        ] as const).map(([subject, image]) => (
          <div key={subject} className={`hero-scene hero-scene-${subject}`}>
            <img
              src={image.src}
              srcSet={`${image.small} ${image.smallWidth}w, ${image.src} ${image.width}w`}
              sizes={subject === "drawing"
                ? "(max-width: 767px) calc(200vw - 88px), (max-width: 1023px) 145vw, 100vw"
                : "(max-width: 767px) 65vw, (max-width: 1023px) 60vw, 40vw"}
              width={image.width}
              height={image.height}
              fetchPriority={subject === "shoulder" ? "high" : "auto"}
              decoding="async"
              alt=""
            />
          </div>
        ))}
      </figure>
    </section>
  );
}
