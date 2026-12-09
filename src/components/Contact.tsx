import { copy } from "../content";
import type { OpenDialog } from "../content";
import { ConsultationButton, Reveal } from "./UI";

export default function Contact({ openDialog }: { openDialog: OpenDialog }) {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <Reveal className="shell contact-grid">
        <h2 id="contact-heading">
          It begins with
          <br />a conversation.
        </h2>
        <div className="contact-action">
          <p>{copy.contact.body}</p>
          <ConsultationButton onClick={() => openDialog("contact")} />
        </div>
      </Reveal>
    </section>
  );
}
