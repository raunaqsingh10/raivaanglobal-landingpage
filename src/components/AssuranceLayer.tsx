import { useReveal } from "./UI";

const raivan = ["Strategy", "Oversight", "Verification"] as const;
const existing = ["People", "Systems", "Providers"] as const;

/**
 * The relationship at the heart of RAIVAN: the client above, their existing
 * security below, and RAIVAN as the independent layer every line passes
 * through. Lines are muted below the layer and clear above it.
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
        {/* Tier 1 — the client */}
        <div className="layer-row row-client">
          <p className="row-label">You</p>
          <div className="row-body client-body">
            <div className="client-bar">
              <span>Individuals</span>
              <span>Families</span>
              <span>Enterprises</span>
            </div>
            <div className="client-stubs" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span key={i} style={{ ["--i" as string]: i }}>
                  <span className="line-clear" />
                </span>
              ))}
            </div>
          </div>
          <p className="row-note">
            One shared interest: <span className="text-bright">yours.</span>
          </p>
        </div>

        {/* Tier 2 — RAIVAN */}
        <div className="layer-row row-raivan">
          <p className="row-label">
            <span className="row-label-brand">RAIVAN</span>
            Independent assurance
          </p>
          <div className="row-body">
            <div className="raivan-band">
              {raivan.map((name, i) => (
                <div
                  key={name}
                  className="raivan-node"
                  style={{ ["--i" as string]: i }}
                >
                  <span className="line-clear" aria-hidden="true" />
                  <span className="line-muted" aria-hidden="true" />
                  <span className="reticle" aria-hidden="true" />
                  <span className="node-name">{name}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="row-note">
            <strong>RAIVAN</strong> independently evaluates its effectiveness.
          </p>
        </div>

        {/* Tier 3 — existing security */}
        <div className="layer-row row-existing">
          <p className="row-label">Your existing security</p>
          <div className="row-body existing-nodes">
            {existing.map((name, i) => (
              <div
                key={name}
                className="existing-node"
                style={{ ["--i" as string]: i }}
              >
                <span className="line-muted" aria-hidden="true" />
                <span className="cluster" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span className="node-name">{name}</span>
              </div>
            ))}
          </div>
          <p className="row-note">
            Your existing security delivers protection.
          </p>
        </div>
      </div>
      <figcaption id="layer-caption" className="layer-caption">
        <span className="sr-only">
          Existing security delivers protection. RAIVAN sits on the client's
          side, between the client and their existing security, and
          independently evaluates its effectiveness.{" "}
        </span>
        Complementary responsibilities. One shared interest: yours.
      </figcaption>
    </figure>
  );
}
