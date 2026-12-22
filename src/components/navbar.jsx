import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

const linkClass = ({ isActive }) =>
  `py-2 underline-offset-8 decoration-2 hover:underline ${isActive ? "font-bold underline" : ""}`;

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <nav aria-label="Main" className={`fixed inset-x-0 top-0 z-50 ${isOpen ? "bg-black" : "bg-black/90"}`}>
      <div className="wrap flex h-16 items-center justify-between">
        <Link to="/" onClick={() => setIsOpen(false)} className="text-lg font-bold">
          Keng Puthearith
        </Link>

        <div className="hidden gap-8 md:flex">
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="-mr-3 p-3 md:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={isOpen ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
          </svg>
        </button>
      </div>

      {isOpen && (
        <div id="mobile-menu" className="wrap flex flex-col border-b border-edge pb-6 text-xl md:hidden">
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} onClick={() => setIsOpen(false)} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
