import { copy, images } from "../content";
import type { OpenDialog } from "../content";
import { TextLink } from "./UI";

export default function Clients({ openDialog }: { openDialog: OpenDialog }) {
  return (
    <section
      id="clients"
      className="clients section-space shell"
      aria-labelledby="clients-heading"
    >
      <h2 id="clients-heading" className="clients-heading">
        {copy.clients.title}
      </h2>
      <div className="client-stories">
        {(["private", "enterprise"] as const).map((kind) => (
          <article
            key={kind}
            className={`client-story client-${kind} grid items-center gap-9 md:grid-cols-[1fr_1.3fr] lg:gap-24`}
          >
              <h3 className="client-title">{copy.clients[kind].title}</h3>
            <figure className="client-image overflow-hidden">
              <img
                src={images[kind]}
                alt={
                  kind === "private"
                    ? "A secluded private residence in landscaped grounds at dusk"
                    : "The interior of a large industrial manufacturing facility"
                }
                width="1122"
                height="1402"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </figure>
              <div className="client-copy">
                <p>{copy.clients[kind].body}</p>
                <TextLink onClick={() => openDialog(kind)}>
                  {copy.clients[kind].action}
                </TextLink>
              </div>
          </article>
        ))}
      </div>
    </section>
  );
}
