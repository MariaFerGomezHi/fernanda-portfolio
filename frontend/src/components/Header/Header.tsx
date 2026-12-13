
import { useState } from "react";
import "./Header.css";

type Language = "es" | "en";

interface HeaderProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
}

const translations = {
  es: [
    { label: "Sobre mí", href: "#about" },
    { label: "Experiencia", href: "#experience" },
    { label: "Proyectos", href: "#projects" },
    { label: "Habilidades", href: "#skills" },
    { label: "Contacto", href: "#contact" },
  ],
  en: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
};

function Header({ language, onLanguageChange }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = translations[language];

  const changeLanguage = (newLanguage: Language) => {
    onLanguageChange(newLanguage);
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <a
        href="#home"
        className="header-logo"
        aria-label="María Fernanda Gómez - Inicio"
      >
        MFG.
      </a>

      <nav className={`header-nav ${menuOpen ? "open" : ""}`}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="header-right">
        <div className="language-selector" aria-label="Seleccionar idioma">
          <button
            className={language === "es" ? "active" : ""}
            onClick={() => changeLanguage("es")}
            aria-pressed={language === "es"}
          >
            ES
          </button>

          <span>|</span>

          <button
            className={language === "en" ? "active" : ""}
            onClick={() => changeLanguage("en")}
            aria-pressed={language === "en"}
          >
            EN
          </button>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Header;
