import { useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

const links = [
  { label: "Home", path: "/" },
  { label: "Sobre", path: "/sobre" },
  { label: "Habilidades", path: "/habilidades" },
  { label: "Projetos", path: "/projetos" },
  { label: "Contato", path: "/contato" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  function toggleMenu() {
    setIsOpen((current) => !current);
  }

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className={styles.header}>
      <button
        type="button"
        className={styles.menuButton}
        onClick={toggleMenu}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
      >
        <i className="bi bi-list" aria-hidden="true" />
      </button>
      <nav className={`${styles.nav} ${isOpen ? styles.open : ""}`}>
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ""}`
            }
            onClick={closeMenu}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
