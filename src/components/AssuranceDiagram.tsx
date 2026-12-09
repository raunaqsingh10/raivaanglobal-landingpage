import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// A schematic of an environment, never a scored or purported client assessment.
function EstatePlan() {
  return (
    <svg
      className="estate-plan"
      viewBox="0 0 640 400"
      fill="none"
      role="img"
      aria-labelledby="estate-plan-title estate-plan-desc"
    >
      <title id="estate-plan-title">
        An estate and its existing security arrangements
      </title>
      <desc id="estate-plan-desc">
        A house, grounds, access routes and security systems. An independent
        assessment brings coverage, coordination and readiness into focus across
        the same arrangements.
      </desc>
      <g className="plan-perimeter" stroke="currentColor" strokeWidth="1.2">
        <path d="M62 45h516v305H357m-60 0H62V45" />
        <path d="M74 57h492v281H357m-60 0H74V57" opacity=".4" />
        <path d="M297 350v-37h60v37m-30-37V267m-15 46V267m30 46V267" />
        <path d="M327 267h83V137h-22m-61 130H184V137h19" opacity=".5" />
      </g>
      <g className="plan-building" stroke="currentColor" strokeWidth="1.2">
        <path d="M202 110h190v151H202V110Z" />
        <path d="M208 116h178v139H208V116Z" />
        <path d="M202 167h65m25 0h100M267 110v57m-65 44h65v50m25-94v94m41-94v94m-41-49h100" />
        <path
          d="M252 167a15 15 0 0 1 15-15m25 15a15 15 0 0 1 15-15M267 211a15 15 0 0 0-15 15m40-14a15 15 0 0 1 15-15"
          opacity=".55"
        />
        <path
          d="M213 120h28v12h-28zM213 140h20v20h-20zM345 178h30v20h-30zM345 222h30v20h-30z"
          opacity=".3"
        />
        <path d="M270 122h58v32h-58zM274 126h50v24h-50z" opacity=".4" />
        <path d="M402 179h67v82h-67zM407 184h57v72h-57z" opacity=".6" />
        <path d="M410 199h51m-51 12h51m-51 12h51m-51 12h51" opacity=".2" />
      </g>
      <g className="plan-gardens" stroke="currentColor" strokeWidth="1">
        {[
          [117, 103, 17],
          [150, 78, 13],
          [112, 150, 13],
          [145, 180, 20],
          [114, 235, 17],
          [148, 290, 13],
          [505, 87, 15],
          [534, 132, 20],
          [506, 178, 13],
          [537, 219, 17],
          [504, 291, 20],
          [232, 306, 12],
        ].map(([x, y, r]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r={r} />
            <circle cx={x} cy={y} r={r - 5} opacity=".35" />
          </g>
        ))}
        <path d="M202 93h190M188 111v150M202 278h85M369 278h23" opacity=".35" />
      </g>
      <g className="plan-systems" strokeWidth="1.25">
        <path d="m88 72 37 7-30 30-7-37Zm464 0-37 7 30 30 7-37ZM88 324l37-7-30-30-7 37Zm464 0-37-7 30-30 7 37Z" />
        <circle cx="88" cy="72" r="3" />
        <circle cx="552" cy="72" r="3" />
        <circle cx="88" cy="324" r="3" />
        <circle cx="552" cy="324" r="3" />
        <path d="M174 289h16m-8-8v16M458 111h16m-8-8v16M320 285h16m-8-8v16" />
      </g>
      <g className="review-layer">
        <g className="review-wash" fill="currentColor">
          <path d="M202 110h190v151H202Z" opacity=".09" />
          <path
            d="m88 72 75 15-61 60Zm464 0-75 15 61 60ZM88 324l75-15-61-60Zm464 0-75-15 61-60Z"
            opacity=".12"
          />
          <path d="M297 313h60v37h-60Z" opacity=".22" />
        </g>
        <g className="review-frame" stroke="currentColor" strokeWidth="1.5">
          <path d="M34 71V19h52m468 0h52v52m0 258v52h-52m-468 0H34v-52" />
        </g>
        <g className="review-focus" stroke="currentColor" strokeWidth="1.4">
          <path d="M195 135v-32h32m141 0h31v32m0 101v32h-31m-141 0h-32v-32" />
          <path d="m88 72 37 7-30 30-7-37Zm464 0-37 7 30 30 7-37ZM88 324l37-7-30-30-7 37Zm464 0-37-7 30-30 7 37Z" />
          <path d="M289 324v-19h76v19m-76 15v19h76v-19" />
        </g>
        <g
          className="review-notes"
          fill="currentColor"
          fontSize="14"
          fontFamily="inherit"
        >
          <g className="review-note">
            <path
              d="M117 92h31V77h20"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
            <text x="177" y="81">
              Coverage
            </text>
          </g>
          <g className="review-note">
            <path d="M399 139h24" stroke="currentColor" strokeWidth="1" />
            <text x="432" y="143">
              Coordination
            </text>
          </g>
          <g className="review-note">
            <path d="M365 331h24" stroke="currentColor" strokeWidth="1" />
            <text x="398" y="335">
              Readiness
            </text>
          </g>
        </g>
      </g>
    </svg>
  );
}

export default function AssuranceDiagram() {
  const sequence = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = sequence.current;
    if (!root) return;
    const media = gsap.matchMedia();
    let mounted = true;

    media.add(
      {
        all: "all",
        reduce: "(prefers-reduced-motion: reduce)",
        desktop: "(min-width: 1024px)",
        roomy: "(min-height: 740px)",
      },
      (context) => {
        if (context.conditions?.reduce) return;
        const figure = root.querySelector<HTMLElement>(".assurance-figure")!;
        const select = gsap.utils.selector(root);
        const top = context.conditions?.desktop ? 112 : 96;
        const fits = figure.offsetHeight < window.innerHeight - top - 24;
        // A brief desktop pause explains the relationship; phones keep native flow.
        const pin = Boolean(
          context.conditions?.desktop && context.conditions?.roomy && fits,
        );
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: figure,
            start: pin ? `top ${top}px` : "top 58%",
            end: pin
              ? () => `+=${Math.min(400, Math.round(window.innerHeight * 0.42))}`
              : "bottom 76%",
            pin: pin ? figure : false,
            scrub: 0.35,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        // The same environment stays in place; only the independent perspective enters.
        timeline
          .fromTo(
            select(".review-layer"),
            { opacity: 0 },
            { opacity: 1, duration: 0.5 },
            0.2,
          )
          .fromTo(
            select(".review-focus"),
            { opacity: 0 },
            { opacity: 1, duration: 0.4 },
            0.35,
          )
          .fromTo(
            select(".review-note"),
            { opacity: 0, y: 5 },
            { opacity: 1, y: 0, stagger: 0.1, duration: 0.25 },
            0.45,
          )
          // Emphasis follows the assessment layer; both roles remain readable.
          .fromTo(
            select(".assurance-future"),
            { opacity: 0.65 },
            { opacity: 1, duration: 0.4 },
            0.35,
          )
          .fromTo(
            select(".assurance-existing"),
            { opacity: 1 },
            { opacity: 0.65, duration: 0.4 },
            0.35,
          )
          .fromTo(
            select(".assurance-with"),
            { opacity: 0.65 },
            { opacity: 1, duration: 0.4 },
            0.2,
          )
          .fromTo(
            select(".assurance-progress"),
            { scaleX: 0 },
            { scaleX: 1, duration: 0.8 },
            0.1,
          )
          .fromTo(
            select(".role-detail"),
            { y: 5 },
            { y: 0, duration: 0.3 },
            0.65,
          );
      },
      root,
    );
    // A font swap may change the panel's height after the first layout.
    void document.fonts.ready.then(() => {
      if (mounted) ScrollTrigger.refresh();
    });
    return () => {
      mounted = false;
      media.revert();
    };
  }, []);

  return (
    <div className="assurance-sequence" ref={sequence}>
      <figure
        className="assurance-figure"
        aria-label="Existing security delivers protection. RAIVAN independently evaluates the effectiveness of those same arrangements."
      >
        <div className="assurance-stages" aria-hidden="true">
          <span>Your existing security</span>
          <span className="assurance-with">With RAIVAN</span>
          <span className="assurance-track">
            <span className="assurance-progress" />
          </span>
        </div>
        <div className="assurance-layout grid items-center lg:grid-cols-[1.28fr_1fr]">
          <div className="estate-visual relative">
            <EstatePlan />
            <ul className="assessment-key" aria-label="Independent assessment">
              <li>Coverage</li>
              <li>Coordination</li>
              <li>Readiness</li>
            </ul>
            <div
              className="security-elements flex justify-center gap-8"
              aria-label="Existing arrangements"
            >
              <span>People</span>
              <span>Systems</span>
              <span>Procedures</span>
            </div>
          </div>
          <div className="assurance-explanation">
            <p className="assurance-statement">
              <span className="assurance-existing">
                Your existing security delivers protection.
              </span>{" "}
              <span className="assurance-future">
                <strong>RAIVAN</strong> independently evaluates its
                effectiveness.
              </span>
            </p>
            <ul className="role-detail" aria-label="RAIVAN's role">
              <li>Strategy</li>
              <li>Oversight</li>
              <li>Verification</li>
            </ul>
          </div>
        </div>
        <figcaption>
          Complementary responsibilities. One shared interest: yours.
        </figcaption>
      </figure>
    </div>
  );
}
