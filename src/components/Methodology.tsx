import { useEffect, useState } from "react";
import { copy, sections, stages } from "../content";
import type { OpenDialog } from "../content";
import { Reveal, SectionLabel, TextLink, useReveal } from "./UI";

const TARGET = 4174;
const format = (n: number) => n.toLocaleString("en-GB");

function useCountUp(active: boolean) {
  const [value, setValue] = useState<string>(copy.methodology.number);
  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const start = performance.now();
    const duration = 1800;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(format(Math.round(TARGET * eased)));
      if (t < 1) frame = requestAnimationFrame(tick);
      else setValue(copy.methodology.number);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active]);
  return value;
}

function Ring() {
  const ticks = Array.from({ length: 180 }, (_, i) => i * 2);
  return (
    <svg className="ring-svg" viewBox="0 0 600 600" aria-hidden="true">
      <g className="ring-ticks">
        {ticks.map((deg) => {
          const major = deg % 60 === 0;
          const mid = deg % 10 === 0;
          return (
            <line
              key={deg}
              x1="300"
              y1={major ? 42 : mid ? 50 : 54}
              x2="300"
              y2="62"
              className={major ? "tick-major" : mid ? "tick-mid" : "tick"}
              transform={`rotate(${deg} 300 300)`}
            />
          );
        })}
      </g>
      <circle className="ring-track" cx="300" cy="300" r="238" />
      <circle className="ring-inner" cx="300" cy="300" r="196" />
      <g className="ring-sweep">
        <circle
          cx="300"
          cy="300"
          r="238"
          pathLength="360"
          strokeDasharray="60 300"
          transform="rotate(-90 300 300)"
        />
      </g>
      {stages.map((_, i) => {
        const a = ((i * 60 - 90) * Math.PI) / 180;
        return (
          <circle
            key={i}
            className="ring-node"
            cx={300 + 238 * Math.cos(a)}
            cy={300 + 238 * Math.sin(a)}
            r="5"
          />
        );
      })}
    </svg>
  );
}

export default function Methodology({
  openDialog,
}: {
  openDialog: OpenDialog;
}) {
  const [ref, visible] = useReveal<HTMLDivElement>(0.35);
  const number = useCountUp(visible);
  return (
    <section
      id="methodology"
      className="methodology section-space"
      aria-labelledby="methodology-heading"
    >
      <div className="shell method-grid">
        <Reveal className="method-copy">
          <SectionLabel>{sections.methodology[1]}</SectionLabel>
          <h2 id="methodology-heading" className="sr-only">
            Our methodology
          </h2>
          <p className="method-body">{copy.methodology.body}</p>
          <TextLink onClick={() => openDialog("methodology")}>
            {copy.methodology.action}
          </TextLink>
          <p className="method-note">{copy.methodology.note}</p>
        </Reveal>

        <div
          ref={ref}
          className={`method-ring ${visible ? "is-live" : ""}`}
        >
          <Ring />
          <div className="ring-center">
            <p className="audit-number" aria-label={copy.methodology.number}>
              <span aria-hidden="true">{number}</span>
            </p>
            <p className="audit-caption">{copy.methodology.caption}</p>
          </div>
          <ol className="ring-stages" aria-label="Six stages of security assurance">
            {stages.map((stage, i) => {
              const a = ((i * 60 - 90) * Math.PI) / 180;
              return (
                <li
                  key={stage.name}
                  className={`stage stage-${i}`}
                  style={{
                    left: `calc(50% + ${Math.cos(a).toFixed(4)} * var(--r))`,
                    top: `calc(50% + ${Math.sin(a).toFixed(4)} * var(--r))`,
                    ["--i" as string]: i,
                  }}
                >
                  <span className="stage-index">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="stage-name">{stage.name}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
