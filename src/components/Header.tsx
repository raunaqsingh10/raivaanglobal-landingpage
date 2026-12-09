import { useEffect, useState } from "react";
import { Brand } from "./UI";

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
        <a href="#contact" className="header-contact">
          Contact
        </a>
      </div>
    </header>
  );
}
