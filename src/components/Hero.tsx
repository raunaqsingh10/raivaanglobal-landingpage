import { copy, images } from "../content";
import { TextLink } from "./UI";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <figure className="hero-media" aria-hidden="true">
        <img
          src={images.hero.src}
          srcSet={`${images.hero.small} 960w, ${images.hero.src} ${images.hero.width}w`}
          sizes="(max-width: 767px) 160vw, 75vw"
          width={images.hero.width}
          height={images.hero.height}
          fetchPriority="high"
          decoding="async"
          alt=""
        />
        <span className="crop crop-tl" />
        <span className="crop crop-tr" />
        <span className="crop crop-bl" />
        <span className="crop crop-br" />
      </figure>

      <div className="shell hero-inner">
        <p className="hero-eyebrow">
          <span className="hero-eyebrow-rule" aria-hidden="true" />
          Independent Security Advisory &amp; Assurance
        </p>
        <h1 id="hero-heading" className="hero-title">
          <span className="line">
            <span>Your <em>independent</em></span>
          </span>
          <span className="line">
            <span>security advisers.</span>
          </span>
        </h1>
        <div className="hero-foot">
          <p className="hero-description">{copy.hero.body}</p>
          <TextLink href="#approach">{copy.hero.action}</TextLink>
        </div>
      </div>

      <div className="shell hero-rail" aria-hidden="true">
        <span>01</span>
        <span className="hero-rail-line" />
        <span className="hero-scroll">Scroll</span>
      </div>
    </section>
  );
}
