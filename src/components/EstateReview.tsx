import { useEffect, useRef, useState } from "react";
import estate from "../../assets/estate-review.webp";
import estateSmall from "../../assets/estate-review-small.webp";

/*
 * Fig. — a private city residence from above, seen twice. Left of the divider:
 * the client's existing security, drawn over the photograph. Right of it: the
 * same house under RAIVAN's independent review, with three findings on real
 * places. Scrolling moves the divider across. A schematic over a concept image,
 * never a purported client assessment.
 *
 * Drawing coordinates are pixels of the photograph (1122 × 1402).
 */

const W = 1122;
const H = 1402;

type Camera = [x: number, y: number, dir: number, spread: number, range: number];
// Every camera faces the street, the gate or the garden. None sees the roof,
// and the one up the service passage stops halfway: findings 1 and 2.
const cameras: Camera[] = [
  [722, 1062, 118, 62, 150],
  [852, 1060, -91, 22, 290],
  [610, 712, 96, 78, 230],
  [192, 1064, -9, 24, 400],
];
const POST = { x: 884, y: 1106 };
const rad = (d: number) => (d * Math.PI) / 180;
const cone = ([x, y, dir, spread, r]: Camera) => {
  const a = rad(dir - spread / 2);
  const b = rad(dir + spread / 2);
  return `M${x} ${y}L${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}A${r} ${r} 0 0 1 ${(x + r * Math.cos(b)).toFixed(1)} ${(y + r * Math.sin(b)).toFixed(1)}Z`;
};

/** The boundary: plot wall and the main gate. */
function Boundary() {
  return (
    <g className="plan">
      <path className="p-wall" d="M716 1076H180V172H930V1076H854" />
      <path className="p-gate" d="M704 1064h12v24h-12zM854 1064h12v24h-12z" />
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
      {/* Every camera feeds the recorder in the guard post. */}
      <path className="feed" d={cameras.map(([x, y]) => `M${x} ${y}L${POST.x} ${POST.y}`).join("")} />
      {cameras.map(([x, y]) => (
        <circle key={`${x}-${y}`} className="cam" cx={x} cy={y} r="9" />
      ))}
      <rect className="post" x={POST.x - 15} y={POST.y - 15} width="30" height="30" />
    </g>
  );
}

/** An open arrowhead whose tip is at (x, y), pointing along deg. */
const arrow = (x: number, y: number, deg: number) => {
  const a = rad(deg + 150);
  const b = rad(deg - 150);
  const l = 18;
  return `M${(x + l * Math.cos(a)).toFixed(1)} ${(y + l * Math.sin(a)).toFixed(1)}L${x} ${y}L${(x + l * Math.cos(b)).toFixed(1)} ${(y + l * Math.sin(b)).toFixed(1)}`;
};

/** RAIVAN's review: three findings on the same house. */
function Review() {
  return (
    <g className="review">
      <defs>
        <pattern id="hatch" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V16" />
        </pattern>
      </defs>
      {/* 1 Open roofline: neighbouring roofs step straight onto an unwatched terrace */}
      <path className="f-zone is-soft" d="M405 250H885V580H405Z" />
      <path className="f-line f-dashed" d="M70 330H386" />
      <path className="f-line" d={arrow(392, 330, 0)} />
      <path className="f-line f-dashed" d="M370 96L436 222" />
      <path className="f-line" d={arrow(439, 228, 62)} />
      <path className="f-line f-dashed" d="M1070 380H904" />
      <path className="f-line" d={arrow(898, 380, 180)} />
      <circle className="f-node" cx="820" cy="200" r="12" />
      {/* 2 Unchecked access: the service passage, beyond the camera's reach */}
      <path className="f-zone" d="M890 300H930V768H890Z" />
      <path className="f-line f-dashed" d="M884 1090V1040Q910 1040 910 1010V318H872" />
      <path className="f-line" d={arrow(866, 318, 180)} />
      {/* 3 No one watching: every feed ends at a recorder nobody monitors live */}
      <circle className="f-node" cx={POST.x} cy={POST.y} r="22" />
      <path className="f-break" d={`M${POST.x - 15} ${POST.y + 15}L${POST.x + 15} ${POST.y - 15}`} />
    </g>
  );
}

const pct = (x: number, y: number) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

const places = [
  { label: "Residence", x: 520, y: 300, strong: true },
  { label: "Courtyard", x: 552, y: 890 },
  { label: "Neighbour", x: 78, y: 470 },
  { label: "Main gate", x: 785, y: 1186 },
];

const findings = [
  {
    n: 1,
    label: "Open roofline",
    note: "Three neighbouring roofs step onto your terrace. No camera, no alarm, and the stair leads down to the bedrooms.",
    x: 640,
    y: 440,
  },
  {
    n: 2,
    label: "Unchecked access",
    note: "Staff and daily vendors use the service passage unlogged, out of camera view, into the house.",
    x: 910,
    y: 712,
    flip: true,
  },
  {
    n: 3,
    label: "No one watching",
    note: "Every camera records. No one monitors them live. A break-in at 2 a.m. is found at breakfast.",
    x: 862,
    y: 1106,
    flip: true,
  },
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

  const photo = (
    <img
      className="review-photo"
      src={estate}
      srcSet={`${estateSmall} 720w, ${estate} 1122w`}
      sizes="(max-width: 767px) 92vw, 44vw"
      alt=""
      width={1122}
      height={1402}
      loading="lazy"
      decoding="async"
    />
  );

  return (
    <div ref={outer} className={`review-scroll ${static_ ? "is-static" : ""}`}>
      <div ref={stage} className={`review-stage shell ${reviewed ? "is-reviewed" : ""}`}>
        <figure
          className="review-figure"
          aria-label="A private city residence from above, with its existing security drawn on: cameras on the gate, the front garden, the courtyard and the service passage, each feeding a recorder in the guard post at the gate. Under RAIVAN's independent review, the same house shows three findings: neighbouring roofs that step onto an unwatched roof terrace, a service passage that staff and vendors use unlogged and out of camera view, and cameras that record but that no one monitors live."
        >
          <div className="review-canvas">
            <div className="layer layer-existing" aria-hidden="true">
              {photo}
              <svg viewBox={`0 0 ${W} ${H}`}>
                <Boundary />
                <Security />
              </svg>
            </div>
            <div className="layer layer-review" aria-hidden="true">
              {photo}
              <svg viewBox={`0 0 ${W} ${H}`}>
                <g className="dimmed">
                  <Boundary />
                  <Security />
                </g>
                <Review />
              </svg>
              {findings.map((f) => (
                <span key={f.n} className={`finding ${f.flip ? "is-flipped" : ""}`} style={pct(f.x, f.y)}>
                  <b>{f.n}</b>
                  <span>{f.label}</span>
                </span>
              ))}
            </div>
            <div className="places" aria-hidden="true">
              {places.map((p) => (
                <span key={p.label} className={`place is-center ${p.strong ? "is-strong" : ""}`} style={pct(p.x, p.y)}>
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
            <li><i className="lg-route" />Feed to recorder</li>
            <li><i className="lg-post" />Guard post</li>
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
            <ol className="finding-list" aria-label="What the review finds">
              {findings.map((f) => (
                <li key={f.n}>
                  <b>{f.n}</b>
                  <span>
                    {f.label}
                    <small>{f.note}</small>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <p className="review-caption">Complementary responsibilities. One shared interest: yours.</p>
        </div>
      </div>
    </div>
  );
}
