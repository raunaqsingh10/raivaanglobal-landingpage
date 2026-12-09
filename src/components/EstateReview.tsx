import { useEffect, useRef, useState } from "react";

/*
 * Fig. — the same estate seen twice. Left of the divider: the client's
 * existing security, complete and sophisticated. Right of it: the same
 * arrangements under RAIVAN's independent review. Scrolling moves the
 * divider across the plan. A schematic, never a purported client assessment.
 */

type Camera = [x: number, y: number, dir: number, range: number, spread: number];
// Field-of-view wedges. The north wall between the residence and the service
// gate is deliberately left outside every wedge: finding 1.
const cameras: Camera[] = [
  [68, 552, -50, 210, 60],
  [932, 552, 230, 210, 60],
  [68, 58, 62, 190, 50],
  [548, 508, 205, 130, 70],
  [330, 172, 195, 150, 64],
  [670, 172, 22, 170, 64],
];
const rad = (d: number) => (d * Math.PI) / 180;
const cone = ([x, y, dir, r, spread]: Camera) => {
  const a = rad(dir - spread / 2);
  const b = rad(dir + spread / 2);
  return `M${x} ${y}L${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}A${r} ${r} 0 0 1 ${(x + r * Math.cos(b)).toFixed(1)} ${(y + r * Math.sin(b)).toFixed(1)}Z`;
};
const trees: [number, number, number][] = [
  [96, 200, 20], [128, 246, 16], [92, 300, 22], [132, 352, 14], [270, 470, 18],
  [300, 520, 13], [700, 520, 16], [650, 486, 12], [770, 300, 18], [826, 330, 22],
  [890, 290, 15], [888, 390, 18], [800, 380, 13], [260, 92, 16], [300, 120, 12],
  [430, 90, 14], [900, 120, 16], [740, 110, 12], [200, 300, 12],
];

/** The estate: ground, buildings and grounds, with no security shown. */
function Plan() {
  return (
    <g className="plan">
      <rect className="p-lane" x="0" y="0" width="1000" height="32" />
      <rect className="p-road" x="0" y="584" width="1000" height="56" />
      <path className="p-roadline" d="M0 612H1000" />
      <rect className="p-ground" x="60" y="50" width="880" height="510" />
      {trees.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} className="p-tree" cx={x} cy={y} r={r} />
      ))}
      {/* Drive and forecourt */}
      <path className="p-paving" d="M478 560V462A44 44 0 0 1 456 424A44 44 0 1 1 544 424A44 44 0 0 1 522 462V560Z" />
      <circle className="p-planting" cx="500" cy="420" r="16" />
      {/* Buildings */}
      <path className="p-building" d="M330 170H670V330H560V384H440V330H330Z" />
      <path className="p-interior" d="M450 170V330M560 170V330M330 250H450M560 250H670M440 330H560" />
      <rect className="p-building" x="92" y="402" width="148" height="96" />
      <rect className="p-building" x="546" y="500" width="56" height="44" />
      <rect className="p-pool" x="720" y="196" width="150" height="58" rx="2" />
      {/* Boundary wall, main gate (south) and service gate (north) */}
      <path className="p-wall" d="M470 560H60V50H800M840 50H940V560H530" />
      <path className="p-gate" d="M470 560l18-14M530 560l-18-14M800 50l14 16" />
    </g>
  );
}

/** The client's existing arrangements. */
function Security() {
  return (
    <g className="security">
      <g className="cones">
        {cameras.map((c) => (
          <path key={`${c[0]}-${c[1]}`} d={cone(c)} />
        ))}
      </g>
      <path className="patrol" d="M304 146H696V408H304Z" />
      {cameras.map(([x, y]) => (
        <circle key={`${x}-${y}`} className="cam" cx={x} cy={y} r="5.5" />
      ))}
      <rect className="post" x="104" y="104" width="22" height="22" />
      <rect className="post" x="563" y="511" width="22" height="22" />
      <rect className="control" x="356" y="286" width="24" height="24" />
      <circle className="control-dot" cx="368" cy="298" r="4.5" />
    </g>
  );
}

/** RAIVAN's review: three findings, drawn bright over the dimmed estate. */
function Review() {
  return (
    <g className="review">
      <defs>
        <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V8" />
        </pattern>
      </defs>
      {/* 1 Coverage: unobserved stretch of the north wall, by the service gate */}
      <rect className="f-zone" x="500" y="54" width="436" height="58" />
      {/* 2 Coordination: gatehouse to control room */}
      <path className="f-line f-dashed" d="M574 500V470H368V312" />
      <path className="f-break" d="M358 384l20 10M358 396l20 10" />
      {/* 3 Readiness: guard post to the service gate */}
      <path className="f-line" d="M126 126H820V58" />
      <path className="f-line" d="M811 70l9-14 9 14" />
      {[200, 280, 360, 440, 520, 600, 680, 760].map((x) => (
        <path key={x} className="f-tick" d={`M${x} 120v12`} />
      ))}
      <circle className="f-node" cx="115" cy="115" r="7" />
      <circle className="f-node" cx="574" cy="522" r="7" />
      <circle className="f-node" cx="368" cy="298" r="7" />
    </g>
  );
}

type Place = {
  label: string;
  x: number;
  y: number;
  center?: boolean;
  strong?: boolean;
  /** Hidden on the upright (phone) plan, where it would run off the edge. */
  landscapeOnly?: boolean;
  /** Where the label sits on the upright plan, when the turned spot does not fit. */
  up?: { left: number; top: number; center?: boolean };
};

const places: Place[] = [
  { label: "Service lane", x: 4, y: 2.6, landscapeOnly: true },
  { label: "Service gate", x: 82, y: 2.6, center: true, up: { left: 84, top: 86.5, center: true } },
  { label: "Main residence", x: 50, y: 39, center: true, strong: true },
  { label: "Guard post", x: 11.5, y: 23.4, center: true, up: { left: 70, top: 11.5, center: true } },
  { label: "Gatehouse", x: 61.5, y: 81.6 },
  { label: "Staff quarters", x: 16.6, y: 70, center: true },
  { label: "Pool", x: 79.5, y: 35.3, center: true },
  { label: "Control room", x: 39, y: 46.6 },
  { label: "Main gate", x: 50, y: 95.5, center: true, up: { left: 2, top: 44 } },
  { label: "Road", x: 4, y: 95.5, landscapeOnly: true },
];

// Positions are percentages of the landscape plan. On phones the plan is drawn
// upright (turned a quarter clockwise), so a point at (x%, y%) moves to
// (100 - y%, x%); `flip` puts the label on the left of its number there.
const findings = [
  { n: 1, label: "Coverage", note: "Unobserved stretch of the perimeter", x: 54, y: 13, flip: true },
  { n: 2, label: "Coordination", note: "Gatehouse to control room", x: 43.6, y: 73.4 },
  { n: 3, label: "Readiness", note: "Response to the service gate", x: 22, y: 19.7, flip: true },
];

const at = (x: number, y: number, upright: boolean) =>
  upright ? { left: `${100 - y}%`, top: `${x}%` } : { left: `${x}%`, top: `${y}%` };

/** Phones get the plan upright so it can fill the screen. */
function useUpright() {
  const [upright, setUpright] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const sync = () => setUpright(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return upright;
}

export default function EstateReview() {
  const outer = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [reviewed, setReviewed] = useState(false);
  const [static_, setStatic] = useState(false);
  const upright = useUpright();
  const viewBox = upright ? "0 0 640 1000" : "0 0 1000 640";
  const turn = upright ? "translate(640 0) rotate(90)" : undefined;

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
          aria-label="An estate and its existing security: cameras, guard posts, a patrol route and a control room. Under RAIVAN's independent review, the same arrangements show an unobserved stretch of wall, the link between gatehouse and control room, and the response route to the service gate."
        >
          <div className={`review-canvas ${upright ? "is-upright" : ""}`}>
            <svg className="layer layer-existing" viewBox={viewBox} aria-hidden="true">
              <g transform={turn}>
                <Plan />
                <Security />
              </g>
            </svg>
            <div className="layer layer-review" aria-hidden="true">
              <svg viewBox={viewBox}>
                <g transform={turn}>
                  <g className="dimmed">
                    <Plan />
                    <Security />
                  </g>
                  <Review />
                </g>
              </svg>
              {findings.map((f) => (
                <span
                  key={f.n}
                  className={`finding ${upright && f.flip ? "is-flipped" : ""}`}
                  style={at(f.x, f.y, upright)}
                >
                  <b>{f.n}</b>
                  <span>
                    {f.label}
                    <small>{f.note}</small>
                  </span>
                </span>
              ))}
            </div>
            <div className="places" aria-hidden="true">
              {places.filter((p) => !(upright && p.landscapeOnly)).map((p) => (
                <span
                  key={p.label}
                  className={`place ${(upright && p.up ? p.up.center : p.center) ? "is-center" : ""} ${p.strong ? "is-strong" : ""}`}
                  style={
                    upright && p.up
                      ? { left: `${p.up.left}%`, top: `${p.up.top}%` }
                      : at(p.x, p.y, upright)
                  }
                >
                  {p.label}
                </span>
              ))}
            </div>
            <div className="review-divider" aria-hidden="true">
              <span className="divider-tag tag-left">Your existing security</span>
              <span className="divider-tag tag-right">With RAIVAN</span>
            </div>
          </div>
          <ul className="review-legend" aria-label="Existing arrangements shown">
            <li><i className="lg-cam" />Cameras and field of view</li>
            <li><i className="lg-post" />Guard posts</li>
            <li><i className="lg-route" />Patrol route</li>
            <li><i className="lg-control" />Control room</li>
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
