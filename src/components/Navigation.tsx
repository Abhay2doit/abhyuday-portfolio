import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import { sitePath } from "@/data/profile";
import BrandMark from "./BrandMark";

const links = [
  ["Work", "/#projects"],
  ["About", "/#customer-first"],
  ["Experience", "/#experience"],
  ["AI Corner", "/ai-corner/"],
];

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const [raised, setRaised] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const home = useLocation().pathname === "/";
  useEffect(() => {
    const scroll = () => setRaised(window.scrollY > 12);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  const href = (path: string) => (home && path.startsWith("/#") ? path.slice(1) : sitePath(path));
  return (
    <header
      className="masthead"
      data-open={open}
      data-raised={raised}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <nav className="container mx-auto" aria-label="Main navigation">
        <a
          className="brand"
          href={home ? "#main-content" : sitePath()}
          aria-label="Abhyuday Bhadauriya, home"
          onClick={() => setOpen(false)}
        >
          <BrandMark />
        </a>
        <div className="nav-cta">
          <a className="button-dark" href={href("/#contact")} onClick={() => setOpen(false)}>
            Let’s talk <ArrowUpRight size={17} aria-hidden />
          </a>
          <button
            ref={button}
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="portfolio-nav"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
        <div className="nav-links" id="portfolio-nav">
          {links.map(([label, path]) => (
            <a key={label} href={href(path)} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
};
export default Navigation;
