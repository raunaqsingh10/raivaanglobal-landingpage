import { copy } from "../content";
import type { OpenDialog } from "../content";
import { ConsultationButton } from "./UI";

export default function Contact({ openDialog }: { openDialog: OpenDialog }) {
  return (
    <section
      id="contact"
      className="contact shell"
      aria-labelledby="contact-heading"
    >
      <div className="contact-inner grid items-end gap-9 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
        <div>
          <h2 id="contact-heading">
            It begins with
            <br />a conversation.
          </h2>
          <p>{copy.contact.body}</p>
        </div>
        <div className="contact-action">
          <ConsultationButton onClick={() => openDialog("contact")} />
        </div>
      </div>
    </section>
  );
}
