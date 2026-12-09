import { copy, images, sections } from "../content";
import type { OpenDialog } from "../content";
import { ConsultationButton, Reveal, SectionLabel } from "./UI";

export default function Contact({ openDialog }: { openDialog: OpenDialog }) {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="contact-texture" aria-hidden="true">
        <img src={images.aerial} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="contact-rings" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <Reveal className="shell contact-inner">
        <SectionLabel index={sections.contact[0]}>
          {sections.contact[1]}
        </SectionLabel>
        <h2 id="contact-heading" className="display-1">
          It begins with
          <br />
          <em>a conversation.</em>
        </h2>
        <p>{copy.contact.body}</p>
        <ConsultationButton onClick={() => openDialog("contact")} />
      </Reveal>
    </section>
  );
}
