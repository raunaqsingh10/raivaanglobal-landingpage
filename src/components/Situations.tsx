import { useState } from "react";
import { situations as c } from "../extended";
import { Reveal } from "./UI";

const tabs = [
  { key: "private", label: "Private clients" },
  { key: "enterprise", label: "Enterprise clients" },
] as const;

/** Situations the reader can hold their own arrangements against. */
export default function Situations() {
  const [active, setActive] = useState<"private" | "enterprise">("private");
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const next = active === "private" ? "enterprise" : "private";
    setActive(next);
    document.getElementById(`situations-tab-${next}`)?.focus();
  };
  return (
    <section id="situations" className="situations" aria-labelledby="situations-heading">
      <Reveal className="shell section-head">
        <h2 id="situations-heading">{c.title}</h2>
        <p className="lede">{c.body}</p>
      </Reveal>
      <Reveal className="shell">
        <div className="tabs" role="tablist" aria-label="Situations for" onKeyDown={onKey}>
          {tabs.map((t) => (
            <button
              key={t.key}
              id={`situations-tab-${t.key}`}
              type="button"
              role="tab"
              aria-selected={active === t.key}
              aria-controls={`situations-panel-${t.key}`}
              tabIndex={active === t.key ? 0 : -1}
              className="tab"
              onClick={() => setActive(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>
        {tabs.map((t) => (
          <ol
            key={t.key}
            id={`situations-panel-${t.key}`}
            role="tabpanel"
            aria-labelledby={`situations-tab-${t.key}`}
            className="situation-grid"
            hidden={active !== t.key}
          >
            {c[t.key].map((s, i) => (
              <li key={s.title}>
                <span className="item-index">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.situation}</p>
                <p className="situation-question">{s.question}</p>
              </li>
            ))}
          </ol>
        ))}
      </Reveal>
    </section>
  );
}
