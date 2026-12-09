import { copy, images } from "../content";
import type { OpenDialog } from "../content";
import { Reveal, TextLink } from "./UI";

const alts = {
  private: "A secluded private residence in landscaped grounds at dusk",
  enterprise: "The interior of a large industrial manufacturing facility",
};

export default function Clients({ openDialog }: { openDialog: OpenDialog }) {
  return (
    <section id="clients" className="clients" aria-labelledby="clients-heading">
      <Reveal className="shell clients-heading">
        <h2 id="clients-heading">{copy.clients.title}</h2>
      </Reveal>
      <div className="shell client-pair">
        {(["private", "enterprise"] as const).map((kind) => (
          <Reveal as="article" key={kind} className="client-card">
            <figure className="client-image">
              <img src={images[kind]} alt={alts[kind]} width="1122" height="1402" loading="lazy" decoding="async" />
            </figure>
            <div className="client-text">
              <h3>{copy.clients[kind].title}</h3>
              <p>{copy.clients[kind].body}</p>
              <TextLink onClick={() => openDialog(kind)}>{copy.clients[kind].action}</TextLink>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
