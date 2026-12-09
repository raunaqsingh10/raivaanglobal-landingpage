import { useReveal } from "./UI";

const raivan = ["Strategy", "Oversight", "Verification"] as const;
const existing = ["People", "Systems", "Providers"] as const;

/**
 * The client above, their existing security below, and RAIVAN between them on
 * the client's side. Connections are dashed below RAIVAN and solid above it:
 * what reaches the client has been independently examined.
 */
export default function AssuranceLayer() {
  const [ref, visible] = useReveal<HTMLElement>(0.25);
  return (
    <figure
      ref={ref}
      className={`shell layer-figure ${visible ? "is-live" : ""}`}
      aria-labelledby="layer-caption"
    >
      <div className="layer-grid">
        <div className="layer-row row-client">
          <p className="row-label">
            <span className="row-tier">A</span>You
          </p>
          <div className="row-body client-body">
            <div className="client-bar">
              <span>Individuals</span>
              <span>Families</span>
              <span>Enterprises</span>
            </div>
            <div className="stubs" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span key={i} style={{ ["--i" as string]: i }}>
                  <i className="line-solid" />
                </span>
              ))}
            </div>
          </div>
          <p className="row-note">One shared interest: yours.</p>
        </div>

        <div className="layer-row row-raivan">
          <p className="row-label">
            <span className="row-tier">B</span>
            <span className="row-brand">
              <i className="maroon-mark" aria-hidden="true" />
              RAIVAN
            </span>
          </p>
          <div className="row-body node-row">
            {raivan.map((name, i) => (
              <div key={name} className="node node-raivan" style={{ ["--i" as string]: i }}>
                <i className="line-solid line-top" aria-hidden="true" />
                <i className="line-dashed line-bottom" aria-hidden="true" />
                <span className="node-mark" aria-hidden="true" />
                <span className="node-name">{name}</span>
              </div>
            ))}
          </div>
          <p className="row-note">
            <strong>RAIVAN</strong> independently evaluates its effectiveness.
          </p>
        </div>

        <div className="layer-row row-existing">
          <p className="row-label">
            <span className="row-tier">C</span>Your existing security
          </p>
          <div className="row-body node-row">
            {existing.map((name, i) => (
              <div key={name} className="node node-existing" style={{ ["--i" as string]: i }}>
                <i className="line-dashed line-top" aria-hidden="true" />
                <span className="node-mark" aria-hidden="true" />
                <span className="node-name">{name}</span>
              </div>
            ))}
          </div>
          <p className="row-note">Your existing security delivers protection.</p>
        </div>
      </div>
      <figcaption id="layer-caption" className="layer-caption">
        <span className="sr-only">
          RAIVAN sits on the client's side, between the client and their
          existing security, and independently evaluates its effectiveness.{" "}
        </span>
        <span>Fig. 1</span>
        Complementary responsibilities. One shared interest: yours.
      </figcaption>
    </figure>
  );
}
