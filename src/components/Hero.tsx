import { copy, images } from "../content";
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
        className="hero-art relative overflow-hidden"
        aria-label="Special Forces heritage, estate planning and a private residence at dusk"
      >
        <img
          src={images.hero}
          srcSet={`${images.heroSmall} 800w, ${images.hero} 1122w`}
          sizes="(max-width: 767px) calc(100vw - 44px), (max-width: 1440px) 45vw, 644px"
          width="1122"
          height="1402"
          fetchPriority="high"
          alt="Maroon Special Forces badge, an estate site plan being annotated, and an Indian residence at dusk"
          className="hero-photo"
        />
      </figure>
    </section>
  );
}
