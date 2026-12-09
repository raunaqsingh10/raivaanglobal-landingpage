import { copy } from "../content";
import type { OpenDialog } from "../content";
import { Brand } from "./UI";
export default function Footer({ openDialog }: { openDialog: OpenDialog }) {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-top grid gap-8 border-b border-line pb-10 md:grid-cols-[1fr_auto] md:items-center">
          <Brand footer />
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-8 gap-y-5"
          >
            <a href="#approach">Our approach</a>
            <a href="#firm">The firm</a>
            <button type="button" onClick={() => openDialog("privacy")}>
              Privacy
            </button>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div className="footer-bottom flex flex-col justify-between gap-4 py-7 md:flex-row">
          <p>{copy.footer}</p>
          <p>© {new Date().getFullYear()} RAIVAN Global</p>
        </div>
      </div>
    </footer>
  );
}
