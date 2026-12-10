import { useEffect, useRef, useState } from "react";
import estate from "../../assets/estate-review.webp";
import estateSmall from "../../assets/estate-review-small.webp";

/*
 * Fig. — the estate from the hero film, seen twice. Left of the divider: the
 * client's existing security, drawn over the photograph. Right of it: the same
 * arrangements under RAIVAN's independent review, with three findings on real
 * places. Scrolling moves the divider across. A schematic over a concept image,
 * never a purported client assessment.
 *
 * Drawing coordinates are pixels of the photograph (1600 × 2000), the same
 * geometry as scripts/film/estate-response.html.
 */

const W = 1600;
const H = 2000;

type Camera = [x: number, y: number, dir: number, spread: number, range: number];
// The east wall between y 520 and 960 lies outside every field: finding 1.
const cameras: Camera[] = [
  [1392, 1330, -118, 34, 470],
  [1172, 1010, -135, 31, 470],
  [640, 410, 86, 57, 420],
  [985, 1352, 100, 50, 300],
];
const rad = (d: number) => (d * Math.PI) / 180;
const cone = ([x, y, dir, spread, r]: Camera) => {
  const a = rad(dir - spread / 2);
  const b = rad(dir + spread / 2);
  return `M${x} ${y}L${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}A${r} ${r} 0 0 1 ${(x + r * Math.cos(b)).toFixed(1)} ${(y + r * Math.sin(b)).toFixed(1)}Z`;
};

/** The boundary: wall, gate pillars and the main gate. */
function Boundary() {
  return (
    <g className="plan">
      <path className="p-wall" d="M0 1402H940M1440 1402H1548V488" />
      <path className="p-gate" d="M940 1340V1560H1030V1340ZM1345 1340V1560H1440V1340Z" />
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
      <path className="patrol" d="M1185 1330C1080 1180 960 1030 860 900C760 770 640 640 560 520C520 470 560 420 650 410" />
      {cameras.map(([x, y]) => (
        <circle key={`${x}-${y}`} className="cam" cx={x} cy={y} r="12" />
      ))}
      <rect className="post" x="1318" y="1118" width="44" height="44" />
      <rect className="control" x="556" y="306" width="48" height="48" />
      <circle className="control-dot" cx="580" cy="330" r="9" />
    </g>
  );
}

/** RAIVAN's review: three findings on the same estate. */
function Review() {
  return (
    <g className="review">
      <defs>
        <pattern id="hatch" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V22" />
        </pattern>
      </defs>
      {/* 1 Blind spot: a stretch of the east wall that no camera sees */}
      <rect className="f-zone" x="1462" y="520" width="86" height="440" />
      {/* 2 Broken link: gatehouse to the control room in the house */}
      <path className="f-line f-dashed" d="M1230 1000V700H580V354" />
      <path className="f-break" d="M912 676l22 22M940 676l22 22" />
      {/* 3 Slow response: the long run from the gatehouse to that stretch */}
      <path className="f-line" d="M1408 1000V560H1440" />
      <path className="f-line" d="M1424 544l18 16-18 16" />
      {[920, 840, 760, 680, 600].map((y) => (
        <path key={y} className="f-tick" d={`M1396 ${y}h24`} />
      ))}
      <circle className="f-node" cx="1340" cy="1140" r="16" />
      <circle className="f-node" cx="580" cy="330" r="16" />
    </g>
  );
}

const pct = (x: number, y: number) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

const places = [
  { label: "Main residence", x: 640, y: 236, strong: true },
  { label: "Control room", x: 580, y: 398 },
  { label: "Gatehouse", x: 1340, y: 1236 },
  { label: "Main gate", x: 1188, y: 1620 },
];

const findings = [
  { n: 1, label: "Blind spot", note: "A stretch of the east wall is outside every camera.", x: 1505, y: 900, flip: true },
  { n: 2, label: "Broken link", note: "Gatehouse alerts do not reliably reach the control room.", x: 760, y: 700 },
  { n: 3, label: "Slow response", note: "That stretch is the furthest run from the gatehouse.", x: 1408, y: 640, flip: true },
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
      srcSet={`${estateSmall} 720w, ${estate} 1200w`}
      sizes="(max-width: 767px) 92vw, 44vw"
      alt=""
      width={1200}
      height={1500}
      loading="lazy"
      decoding="async"
    />
  );

  return (
    <div ref={outer} className={`review-scroll ${static_ ? "is-static" : ""}`}>
      <div ref={stage} className={`review-stage shell ${reviewed ? "is-reviewed" : ""}`}>
        <figure
          className="review-figure"
          aria-label="A private estate from above, with its existing security drawn on: cameras and their fields of view, a guard post in the gatehouse, a patrol route along the drive and a control room in the house. Under RAIVAN's independent review, the same estate shows a stretch of the east wall that no camera sees, alerts from the gatehouse that do not reliably reach the control room, and a slow response to that stretch of wall."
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
            <li><i className="lg-post" />Guard post</li>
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
