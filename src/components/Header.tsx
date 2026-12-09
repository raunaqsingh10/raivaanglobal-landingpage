import { useEffect, useState } from "react";
import { Brand } from "./UI";

const links = [
  ["#approach", "Approach"],
  ["#methodology", "Methodology"],
  ["#clients", "Clients"],
  ["#firm", "The firm"],
] as const;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="shell header-inner">
        <Brand />
        <nav className="header-nav" aria-label="Primary">
          {links.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <a href="#contact" className="header-contact">
            Contact
          </a>
        </nav>
        <a href="#contact" className="header-contact header-contact-mobile">
          Contact
        </a>
      </div>
    </header>
  );
}
