import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import wordmark from "../../assets/raivan-wordmark-chalk.svg";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <img
      src={wordmark}
      width={872}
      height={111}
      alt="RAIVAN Global"
      className={`brand-mark ${className}`.trim()}
    />
  );
}

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a
      href="#top"
      className={`brand ${footer ? "brand-footer" : ""}`}
      aria-label="RAIVAN Global — home"
    >
      <Wordmark />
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
      <ArrowUpRightIcon size={20} weight="light" aria-hidden="true" />
    </button>
  );
}
