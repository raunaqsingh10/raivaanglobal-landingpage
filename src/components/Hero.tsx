import { useEffect, useRef, useState } from "react";
import { copy, heroFilm } from "../content";
import { TextLink } from "./UI";

const shots = heroFilm.shots;

export default function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const [shot, setShot] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReduced(media.matches);
      if (media.matches) video.current?.pause();
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    let frame = 0;
    const tick = () => {
      const v = video.current;
      if (v) {
        const t = v.currentTime;
        const index = Math.max(0, shots.findIndex((s, i) => t >= s && t < shots[i + 1]));
        setShot(index);
        setProgress((t - shots[index]) / (shots[index + 1] - shots[index]));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-film">
        <video
          ref={video}
          autoPlay={!reduced}
          muted
          loop
          playsInline
          preload="auto"
          poster={heroFilm.poster}
          aria-hidden="true"
        >
          <source src={heroFilm.smallWebm} type="video/webm" media="(max-width: 767px)" />
          <source src={heroFilm.small} type="video/mp4" media="(max-width: 767px)" />
          <source src={heroFilm.webm} type="video/webm" />
          <source src={heroFilm.src} type="video/mp4" />
        </video>
        <div className="film-meta">
          <ol className="film-shots" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <li key={i} className={i === shot ? "is-current" : i < shot ? "is-past" : ""}>
                <span className="film-shot-number">{String(i + 1).padStart(2, "0")}</span>
                <span className="film-shot-bar">
                  <span style={{ transform: `scaleX(${i === shot ? progress : i < shot ? 1 : 0})` }} />
                </span>
              </li>
            ))}
          </ol>
          {!reduced && (
            <button type="button" className="film-toggle" onClick={toggle} aria-pressed={paused}>
              {paused ? "Play film" : "Pause film"}
            </button>
          )}
        </div>
      </div>

      <div className="shell hero-grid">
        <div className="hero-copy">
          <h1 id="hero-heading">
            Your independent
            <br />
            security advisers.
          </h1>
          <p className="hero-description">{copy.hero.body}</p>
          <TextLink href="#approach">{copy.hero.action}</TextLink>
        </div>
      </div>
    </section>
  );
}
