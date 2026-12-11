import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { copy, heroFilm } from "../content";
import { TextLink } from "./UI";

// Gestures that let a browser start a video it refused to autoplay
// (for example iOS Low Power Mode).
const GESTURES = ["pointerdown", "touchstart", "keydown"] as const;

export default function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const userPaused = useRef(false);

  // The film always plays on its own: muted, inline and looped. If the browser
  // blocks autoplay, it starts on the visitor's first touch or key press. A
  // small control lets anyone pause it (WCAG 2.2.2).
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    const retry = () => {
      if (!userPaused.current) start();
    };
    const stopRetrying = () => GESTURES.forEach((e) => window.removeEventListener(e, retry));
    const start = () => {
      v.play()
        .then(stopRetrying)
        .catch(() => GESTURES.forEach((e) => window.addEventListener(e, retry, { passive: true })));
    };
    const onPlay = () => setPaused(false);
    const onPause = () => setPaused(true);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    start();
    return () => {
      stopRetrying();
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
    };
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      void v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-film">
        <video
          ref={video}
          aria-hidden="true"
          autoPlay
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
        <button
          type="button"
          className="film-toggle"
          onClick={toggle}
          aria-label={paused ? "Play the film" : "Pause the film"}
        >
          {paused ? <PlayIcon size={12} weight="fill" aria-hidden="true" /> : <PauseIcon size={12} weight="fill" aria-hidden="true" />}
        </button>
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
