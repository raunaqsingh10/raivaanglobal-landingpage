import { Brand } from "./UI";

export default function Header() {
  return (
    <header className="site-header sticky top-0">
      <div className="shell header-inner flex items-center justify-between gap-6">
        <Brand />
        <a href="#contact" className="header-contact inline-flex">
          Contact
        </a>
      </div>
    </header>
  );
}
