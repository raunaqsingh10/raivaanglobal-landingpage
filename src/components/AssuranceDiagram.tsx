import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// A schematic of an environment, never a scored or purported client assessment.
// Both panels draw the same site so the only difference is RAIVAN's layer.
const cameras = [
  { at: [30, 24], cone: "M30 24 108 50 56 100Z" },
  { at: [370, 24], cone: "M370 24 292 50 344 100Z" },
  { at: [30, 256], cone: "M30 256 108 230 56 180Z" },
] as const;
const people = [
  [88, 140],
  [178, 214],
  [236, 246],
] as const;

function Site() {
  return (
    <g className="site">
      <g className="site-structure" stroke="currentColor" strokeWidth="1.2">
        <path d="M182 262H22V18h356v244H218" />
        <path d="M182 254v16m36-16v16" />
        <path d="M193 262v-66m14 66v-66" opacity=".45" />
        <rect x="136" y="86" width="128" height="110" />
        <path d="M136 142h60m0-56v110m0-44h68" opacity=".5" />
        <g opacity=".35">
          <circle cx="66" cy="196" r="12" />
          <circle cx="330" cy="140" r="14" />
          <circle cx="112" cy="232" r="9" />
        </g>
      </g>
      <path
        className="site-procedures"
        d="M104 64h192v148m-62 16H104V64"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeDasharray="4 5"
        fill="none"
      />
      <g className="site-systems">
        {cameras.map(({ at: [x, y], cone }) => (
          <g key={`${x}-${y}`}>
            <path d={cone} fill="currentColor" opacity=".14" />
            <circle cx={x} cy={y} r="4.5" fill="currentColor" />
          </g>
        ))}
      </g>
      <g className="site-people" fill="currentColor">
        {people.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5.5" />
        ))}
      </g>
    </g>
  );
}

function Marker({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g className="marker">
      <circle cx={x} cy={y} r="11" />
      <text x={x} y={y + 4.5} textAnchor="middle">
        {n}
      </text>
    </g>
  );
}

function SitePlan({ assessed }: { assessed?: boolean }) {
  const id = assessed ? "plan-after" : "plan-before";
  return (
    <svg
      className={`site-plan ${assessed ? "is-assessed" : ""}`}
      viewBox="-14 -14 428 308"
      fill="none"
      role="img"
      aria-labelledby={`${id}-title`}
    >
      <title id={`${id}-title`}>
        {assessed
          ? "The same site with RAIVAN's independent assessment: how people, systems and procedures work together, a gap in camera coverage that may be overlooked, and the change that closes it."
          : "A site protected by people, camera systems and a patrol procedure."}
      </title>
      <Site />
      {assessed && (
        <g className="assessment">
          <path
            className="assessment-frame"
            d="M-8 26V-8h34m348 0h34v34m0 236v34h-34m-348 0H-8v-34"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <g className="assessment-step" data-step="1">
            <path
              d="M30 24 88 140l90 74 58 32M30 256l58-116m16-76L88 140"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <Marker x={60} y={150} n={1} />
          </g>
          <g className="assessment-step" data-step="2">
            <defs>
              <pattern
                id="gap-hatch"
                width="6"
                height="6"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <path d="M0 0v6" stroke="currentColor" strokeWidth="1.2" />
              </pattern>
            </defs>
            <circle
              cx="322"
              cy="212"
              r="30"
              fill="url(#gap-hatch)"
              fillOpacity=".55"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeDasharray="3 4"
            />
            <Marker x={290} y={178} n={2} />
          </g>
          <g className="assessment-step" data-step="3">
            <path
              d="M370 256 294 232 344 180Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeDasharray="5 4"
              fill="currentColor"
              fillOpacity=".08"
            />
            <circle
              cx="370"
              cy="256"
              r="5"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="var(--color-surface)"
            />
            <Marker x={384} y={226} n={3} />
          </g>
        </g>
      )}
    </svg>
  );
}

function Glyph({ kind }: { kind: "people" | "systems" | "procedures" }) {
  return (
    <svg className="glyph" viewBox="0 0 24 16" aria-hidden="true">
      {kind === "people" && <circle cx="12" cy="8" r="5" fill="currentColor" />}
      {kind === "systems" && (
        <>
          <path d="M3 3 21 7 9 15Z" fill="currentColor" opacity=".3" />
          <circle cx="4" cy="4" r="3.2" fill="currentColor" />
        </>
      )}
      {kind === "procedures" && (
        <path
          d="M1 8h22"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />
      )}
    </svg>
  );
}

export default function AssuranceDiagram() {
  const sequence = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = sequence.current;
    if (!root) return;
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(root);
        // The site stays still; RAIVAN's findings arrive one at a time, in
        // the same order as the numbered list beside them.
        gsap
          .timeline({
            scrollTrigger: {
              trigger: select(".compare-after")[0],
              start: "top 72%",
              once: true,
            },
            defaults: { ease: "power2.out" },
          })
          .from(select(".assessment-frame"), { opacity: 0, duration: 0.5 })
          .from(
            select(".assessment-step"),
            { opacity: 0, duration: 0.45, stagger: 0.35 },
            0.25,
          )
          .from(
            select(".finding"),
            { opacity: 0.25, duration: 0.45, stagger: 0.35 },
            0.25,
          );
      },
      root,
    );
    return () => media.revert();
  }, []);

  return (
    <div className="assurance-sequence" ref={sequence}>
      <figure
        className="compare"
        aria-label="Existing security delivers protection. RAIVAN independently evaluates the effectiveness of those same arrangements."
      >
        <div className="compare-grid">
          <section className="compare-panel compare-before">
            <p className="compare-kicker">
              <span>Existing security</span>
            </p>
            <h3 className="compare-statement">
              Your existing security delivers protection.
            </h3>
            <div className="compare-visual">
              <SitePlan />
            </div>
            <ul className="compare-key" aria-label="Existing arrangements">
              <li>
                <Glyph kind="people" />
                People
              </li>
              <li>
                <Glyph kind="systems" />
                Systems
              </li>
              <li>
                <Glyph kind="procedures" />
                Procedures
              </li>
            </ul>
          </section>

          <div className="compare-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path
                d="M4 12h15m-6-6 6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
              />
            </svg>
          </div>

          <section className="compare-panel compare-after">
            <p className="compare-kicker">
              <span>With RAIVAN</span>
            </p>
            <h3 className="compare-statement">
              <strong>RAIVAN</strong> independently evaluates its effectiveness.
            </h3>
            <div className="compare-visual">
              <SitePlan assessed />
            </div>
            <ol className="compare-findings" aria-label="Independent assessment">
              <li className="finding">
                <span className="finding-n">1</span>
                Assess how they work together
              </li>
              <li className="finding">
                <span className="finding-n">2</span>
                Identify what may be overlooked
              </li>
              <li className="finding">
                <span className="finding-n">3</span>
                Guide what needs to change
              </li>
            </ol>
          </section>
        </div>
        <figcaption>
          Complementary responsibilities. One shared interest: yours.
        </figcaption>
      </figure>
    </div>
  );
}
