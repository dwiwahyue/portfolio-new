import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Project", href: "#project" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 py-3.5 text-white">
      <nav className="relative flex items-center justify-between rounded-full w-11/12 md:w-3/4 max-w-5xl mx-auto bg-white/10 backdrop-blur-md px-6 py-2.5 border border-[#ff8181]/20 shadow-lg">
        <a
          href="#home"
          className="text-2xl font-bold tracking-tight hover:text-rose-200 transition-colors"
        >
          Dwi
        </a>

        <ul className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                className="text-white/90 hover:text-rose-200 transition-colors"
                href={link.href}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="md:hidden p-1.5 rounded-full hover:bg-white/10 transition-colors"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>

        {isOpen && (
          <ul className="md:hidden absolute top-full left-0 right-0 mt-2 flex flex-col gap-2 rounded-2xl bg-[#2B0F14]/95 backdrop-blur-md p-4 border border-[#ff8181]/20 shadow-xl">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-xl px-4 py-2 text-white/90 hover:bg-white/10 hover:text-rose-200 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
