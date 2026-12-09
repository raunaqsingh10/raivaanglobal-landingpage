import { useEffect, useRef, useState } from "react";

/*
 * Fig. — the same estate seen twice. Left of the divider: the client's
 * existing security, complete and sophisticated. Right of it: the same
 * arrangements under RAIVAN's independent review. Scrolling moves the
 * divider across the plan. A schematic, never a purported client assessment.
 */

type Camera = [x: number, y: number, dir: number, range: number, spread: number];
const cameras: Camera[] = [
  [62, 42, 45, 200, 70],
  [938, 42, 135, 200, 70],
  [62, 588, -45, 190, 70],
  [938, 588, 225, 190, 70],
  [462, 596, 110, 70, 70],
  [538, 596, 70, 70, 70],
  [300, 150, 215, 130, 80],
  [720, 300, 40, 150, 80],
];
const rad = (d: number) => (d * Math.PI) / 180;
const cone = ([x, y, dir, r, spread]: Camera) => {
  const a = rad(dir - spread / 2);
  const b = rad(dir + spread / 2);
  return `M${x} ${y}L${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}A${r} ${r} 0 0 1 ${(x + r * Math.cos(b)).toFixed(1)} ${(y + r * Math.sin(b)).toFixed(1)}Z`;
};
const trees: [number, number, number][] = [
  [110, 200, 22], [96, 262, 16], [128, 318, 26], [100, 392, 18], [150, 440, 20],
  [98, 470, 14], [230, 500, 24], [290, 545, 16], [210, 210, 14], [250, 410, 18],
  [700, 470, 22], [650, 545, 16], [740, 560, 18], [880, 300, 24], [900, 380, 16],
  [860, 250, 14], [800, 330, 18], [340, 80, 18], [400, 70, 14], [640, 70, 20],
  [700, 92, 14], [600, 60, 12], [470, 78, 16],
];
const sensors = Array.from({ length: 20 }, (_, i) => 70 + i * 44);

function Plan() {
  return (
    <g className="plan">
      {/* Road */}
      <g className="plan-faint">
        <path d="M0 636H1000M0 678H1000" />
        <path d="M0 657H1000" strokeDasharray="14 12" />
      </g>
      {/* Boundary wall with main gate (south) and service gate (east) */}
      <path className="plan-wall" d="M455 600H50V30H950V110M950 150V600H545" />
      <path className="plan-soft" d="M455 593H57V37H943V110M943 150V593H545" />
      <path className="plan-soft" d="M455 600l20-16M545 600l-20-16M950 110l-16 18" />
      {/* Grounds */}
      <g className="plan-faint">
        {trees.map(([x, y, r]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r={r} />
            <circle cx={x} cy={y} r={r * 0.55} />
          </g>
        ))}
        <path d="M470 600C470 545 440 520 462 478M530 600C530 548 556 522 540 478" />
        <circle cx="500" cy="440" r="46" />
        <circle cx="500" cy="440" r="18" />
        <path d="M943 130H880C860 130 850 136 850 150" />
        <rect x="748" y="158" width="154" height="80" />
      </g>
      {/* Buildings */}
      <g className="plan-solid">
        <path d="M300 150H540V118H720V300H640V380H360V310H300Z" />
        <rect x="100" y="70" width="160" height="78" />
        <rect x="560" y="540" width="56" height="40" />
        <rect x="790" y="440" width="110" height="90" />
        <rect x="760" y="170" width="130" height="56" rx="3" />
      </g>
      <g className="plan-soft">
        <path d="M300 230H460M460 150V380M540 118V300M540 220H720M360 310H640" />
        <path d="M153 70V148M206 70V148M845 440V530" />
        <rect x="766" y="176" width="118" height="44" rx="2" />
      </g>
    </g>
  );
}

function Security() {
  return (
    <g className="security">
      <g className="cones">
        {cameras.map((c) => (
          <path key={`${c[0]}-${c[1]}`} d={cone(c)} />
        ))}
      </g>
      <g className="cams">
        {cameras.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />
        ))}
      </g>
      {/* Patrol route */}
      <path className="patrol" d="M84 64H916V566H84Z" />
      {/* Perimeter sensors */}
      <g className="sensors">
        {sensors.map((x) => (
          <path key={`n${x}`} d={`M${x} 22v-8`} />
        ))}
        {sensors.slice(0, 13).map((_, i) => (
          <path key={`w${i}`} d={`M42 ${60 + i * 42}h-8M958 ${60 + i * 42}h8`} />
        ))}
      </g>
      {/* Guard posts and control room */}
      <g className="posts">
        <rect x="104" y="534" width="18" height="18" />
        <rect x="578" y="550" width="18" height="18" />
        <rect x="396" y="268" width="20" height="20" />
        <circle cx="406" cy="278" r="4" className="post-dot" />
      </g>
    </g>
  );
}

function Review() {
  return (
    <g className="review">
      <defs>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V7" />
        </pattern>
      </defs>
      {/* Exact coverage geometry */}
      <g className="review-cones">
        {cameras.map((c) => (
          <path key={`${c[0]}-${c[1]}`} d={cone(c)} />
        ))}
      </g>
      {/* 1 — an unobserved stretch of the north wall */}
      <path className="review-gap" d="M262 37H770V104H262Z" />
      <path className="review-dim" d="M262 22V112M770 22V112" />
      {/* 2 — gatehouse to control room: the link that must hold */}
      <path className="review-link" d="M587 550V500H406V288" />
      <path className="review-break" d="M398 392l16 10M398 404l16 10" />
      {/* 3 — response route from the guard post to the service gate */}
      <path className="review-route" d="M113 534V64H916V130H943" />
      <path className="review-arrow" d="M930 122l13 8-13 8" />
      {/* Review frame */}
      <path className="review-frame" d="M20 70V0h50M930 0h50v70M980 560v70h-50M70 630H20v-70" />
    </g>
  );
}

const findings = [
  { n: 1, label: "Coverage", x: 51.6, y: 10.3 },
  { n: 2, label: "Coordination", x: 49.6, y: 73.5 },
  { n: 3, label: "Readiness", x: 11.3, y: 46 },
];

export default function EstateReview() {
  const outer = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [reviewed, setReviewed] = useState(false);
  const [static_, setStatic] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setStatic(true);
      setReviewed(true);
      stage.current?.style.setProperty("--x", "0%");
      return;
    }
    let frame = 0;
    let last = -1;
    const update = () => {
      frame = 0;
      const el = outer.current;
      if (!el || !stage.current) return;
      const box = el.getBoundingClientRect();
      const travel = Math.max(1, box.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -box.top / travel));
      // Hold on the existing arrangements, sweep, then hold on the review.
      const s = Math.min(1, Math.max(0, (p - 0.14) / 0.62));
      const eased = s < 0.5 ? 2 * s * s : 1 - Math.pow(-2 * s + 2, 2) / 2;
      if (Math.abs(eased - last) < 0.0005) return;
      last = eased;
      const x = 1 - eased;
      stage.current.style.setProperty("--x", `${(x * 100).toFixed(2)}%`);
      stage.current.style.setProperty("--tr", Math.min(1, Math.max(0, (0.97 - x) / 0.08)).toFixed(2));
      stage.current.style.setProperty("--tl", Math.min(1, Math.max(0, (x - 0.12) / 0.1)).toFixed(2));
      setReviewed(eased > 0.5);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={outer} className={`review-scroll ${static_ ? "is-static" : ""}`}>
      <div
        ref={stage}
        className={`review-stage shell ${reviewed ? "is-reviewed" : ""}`}
      >
        <figure
          className="review-figure"
          aria-label="An estate and its existing security: cameras, guard posts, a patrol route, a control room and perimeter sensors. Under RAIVAN's independent review, the same arrangements show an unobserved stretch of wall, the link between gatehouse and control room, and the response route to the service gate."
        >
          <div className="review-canvas">
            <svg className="layer layer-existing" viewBox="0 0 1000 680" aria-hidden="true">
              <Plan />
              <Security />
            </svg>
            <div className="layer layer-review" aria-hidden="true">
              <svg viewBox="0 0 1000 680">
                <g className="dimmed">
                  <Plan />
                  <Security />
                </g>
                <Review />
              </svg>
              {findings.map((f) => (
                <span
                  key={f.n}
                  className="finding"
                  style={{ left: `${f.x}%`, top: `${f.y}%` }}
                >
                  <b>{f.n}</b>
                  {f.label}
                </span>
              ))}
            </div>
            <div className="review-divider" aria-hidden="true">
              <span className="divider-tag tag-left">Your existing security</span>
              <span className="divider-tag tag-right">With RAIVAN</span>
            </div>
          </div>
          <ul className="review-legend" aria-label="Existing arrangements shown">
            <li><i className="lg-cam" />Cameras</li>
            <li><i className="lg-post" />Guard posts</li>
            <li><i className="lg-route" />Patrol route</li>
            <li><i className="lg-control" />Control room</li>
            <li><i className="lg-sensor" />Perimeter sensors</li>
          </ul>
        </figure>

        <div className="review-text">
          <div className="state state-existing">
            <p className="state-statement">Your existing security delivers protection.</p>
            <p className="state-list">People · Systems · Procedures</p>
          </div>
          <div className="state state-raivan">
            <p className="state-statement">
              <strong>RAIVAN</strong> independently evaluates its effectiveness.
            </p>
            <p className="state-list">Strategy · Oversight · Verification</p>
          </div>
          <p className="review-caption">
            Complementary responsibilities. One shared interest: yours.
          </p>
        </div>
      </div>
    </div>
  );
}
