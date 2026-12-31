import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const links = ["Home", "About", "Skills", "Projects", "Experience", "Education", "Contact"];

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main navigation">
        <button className="brand" onClick={() => goTo("home")} aria-label="Go to home">Kunal Shirke</button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {links.map((link) => (
            <button
              key={link}
              className={`nav-link ${activeSection === link.toLowerCase() ? "active" : ""}`}
              onClick={() => goTo(link.toLowerCase())}
            >
              {link}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}