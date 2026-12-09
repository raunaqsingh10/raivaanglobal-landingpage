import { copy } from "../content";
import type { OpenDialog } from "../content";
import { Brand } from "./UI";

export default function Footer({ openDialog }: { openDialog: OpenDialog }) {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-top">
          <Brand footer />
          <nav aria-label="Footer navigation" className="footer-nav">
            <a href="#approach">Our approach</a>
            <a href="#firm">The firm</a>
            <button type="button" onClick={() => openDialog("privacy")}>
              Privacy
            </button>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>{copy.footer}</p>
          <p>© {new Date().getFullYear()} RAIVAN Global</p>
        </div>
      </div>
    </footer>
  );
}
