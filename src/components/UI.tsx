import type { ReactNode } from "react";

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a
      href="#top"
      className={`brand ${footer ? "brand-footer" : ""}`}
      aria-label="RAIVAN Global — home"
    >
      <span className="brand-word">RAIVAN</span>
      <span className="brand-global">GLOBAL</span>
    </a>
  );
}

export function TextLink({
  children,
  href,
  onClick,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
}) {
  return href ? (
    <a href={href} className="text-link">
      {children}
    </a>
  ) : (
    <button type="button" onClick={onClick} className="text-link">
      {children}
    </button>
  );
}

export function ConsultationButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="consultation-button" onClick={onClick}>
      Request a private consultation
    </button>
  );
}
