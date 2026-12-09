import { useEffect, useRef, useState } from "react";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { Brand } from "./UI";
const links = [
  ["Our approach", "#approach"],
  ["Who we advise", "#clients"],
  ["The firm", "#firm"],
] as const;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const close = () => {
      if (query.matches) setMenuOpen(false);
    };
    query.addEventListener("change", close);
    return () => query.removeEventListener("change", close);
  }, []);
  return (
    <header
      className="site-header sticky top-0"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="shell header-inner flex items-center justify-between gap-6">
        <Brand />
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-9 md:flex"
        >
          {links.map(([title, href]) => (
            <a key={href} href={href}>
              {title}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="header-contact hidden items-center gap-5 md:inline-flex"
        >
          Contact
        </a>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle flex items-center gap-4 md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
          {menuOpen ? (
            <XIcon size={21} weight="light" aria-hidden="true" />
          ) : (
            <ListIcon size={21} weight="light" aria-hidden="true" />
          )}
        </button>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        className="mobile-nav shell md:hidden"
      >
        {[...links, ["Contact", "#contact"]].map(([title, href]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>
            {title}
          </a>
        ))}
      </nav>
    </header>
  );
}
