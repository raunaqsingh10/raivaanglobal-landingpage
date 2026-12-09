import { copy, sections } from "../content";
import type { OpenDialog } from "../content";
import { ConsultationButton, Reveal, RunningHead } from "./UI";

export default function Contact({ openDialog }: { openDialog: OpenDialog }) {
  return (
    <section id="contact" className="contact section" aria-labelledby="contact-heading">
      <div className="shell grid-12">
        <RunningHead index={sections.contact[0]}>{sections.contact[1]}</RunningHead>
        <Reveal className="contact-body">
          <h2 id="contact-heading">
            It begins with
            <br />a conversation.
          </h2>
          <div className="contact-action">
            <p>{copy.contact.body}</p>
            <ConsultationButton onClick={() => openDialog("contact")} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
