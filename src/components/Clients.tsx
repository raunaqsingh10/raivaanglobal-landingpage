import { copy, images, sections } from "../content";
import type { OpenDialog } from "../content";
import { Reveal, SectionLabel, TextLink } from "./UI";

const alts = {
  private: "A secluded private residence in landscaped grounds at dusk",
  enterprise: "The interior of a large industrial manufacturing facility",
};

export default function Clients({ openDialog }: { openDialog: OpenDialog }) {
  return (
    <section
      id="clients"
      className="clients section-space"
      aria-labelledby="clients-heading"
    >
      <Reveal className="shell clients-intro">
        <SectionLabel index={sections.clients[0]}>
          {sections.clients[1]}
        </SectionLabel>
        <h2 id="clients-heading" className="display-2">
          For those who have too much at stake to leave their security{" "}
          <em>unverified.</em>
        </h2>
      </Reveal>
      <div className="shell client-pair">
        {(["private", "enterprise"] as const).map((kind, i) => (
          <Reveal as="article" key={kind} className={`client-card client-${kind}`}>
            <figure className="client-image">
              <img
                src={images[kind]}
                alt={alts[kind]}
                width="1122"
                height="1402"
                loading="lazy"
                decoding="async"
              />
              <figcaption aria-hidden="true">
                <span>{i === 0 ? "I" : "II"}</span>
                <span>{kind === "private" ? "Private" : "Enterprise"}</span>
              </figcaption>
            </figure>
            <h3 className="client-title">{copy.clients[kind].title}</h3>
            <p>{copy.clients[kind].body}</p>
            <TextLink onClick={() => openDialog(kind)}>
              {copy.clients[kind].action}
            </TextLink>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
