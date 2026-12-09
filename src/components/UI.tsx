import { useEffect, useRef, useState } from "react";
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
  const inner = (
    <>
      <span>{children}</span>
      <span className="text-link-rule" aria-hidden="true" />
    </>
  );
  return href ? (
    <a href={href} className="text-link">
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onClick} className="text-link">
      {inner}
    </button>
  );
}

export function ConsultationButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="consultation-button" onClick={onClick}>
      <span>Request a private consultation</span>
      <ArrowUpRightIcon size={18} weight="light" aria-hidden="true" />
    </button>
  );
}

/**
 * Running head in the left margin of each section, as in a printed report:
 * section number above, section name below, aligned to the first line.
 */
export function RunningHead({
  index,
  children,
}: {
  index?: string;
  children: ReactNode;
}) {
  return (
    <p className="running-head">
      {index && <span className="running-index">{index}</span>}
      <span className="running-name">{children}</span>
    </p>
  );
}

/** Adds `is-visible` once the element scrolls into view. */
export function useReveal<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, visible] as const;
}

export function Reveal({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "figure";
}) {
  const [ref, visible] = useReveal<HTMLDivElement>(0.15);
  return (
    <Tag
      ref={ref as never}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
