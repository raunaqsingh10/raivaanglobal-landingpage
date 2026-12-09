import { useEffect, useRef, useState } from "react";
import { copy, heroFilm } from "../content";
import { TextLink } from "./UI";

export default function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReduced(media.matches);
      if (media.matches) video.current?.pause();
      else void video.current?.play().catch(() => {});
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-film" aria-hidden="true">
        <video
          ref={video}
          autoPlay={!reduced}
          muted
          loop
          playsInline
          preload="auto"
          poster={heroFilm.poster}
        >
          <source src={heroFilm.smallWebm} type="video/webm" media="(max-width: 767px)" />
          <source src={heroFilm.small} type="video/mp4" media="(max-width: 767px)" />
          <source src={heroFilm.webm} type="video/webm" />
          <source src={heroFilm.src} type="video/mp4" />
        </video>
      </div>
      <div className="shell hero-copy">
        <h1 id="hero-heading">
          Your independent
          <br />
          security advisers.
        </h1>
        <p className="hero-description">{copy.hero.body}</p>
        <TextLink href="#approach">{copy.hero.action}</TextLink>
      </div>
    </section>
  );
}
