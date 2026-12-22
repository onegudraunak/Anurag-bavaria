import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FaLinkedin, FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/logo.png";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Who we are", to: "/who-we-are" },
  { label: "What we do", to: "/what-we-do" },
  { label: "Insights", to: "/insights" },
  { label: "Contact", to: "/contact-us" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <motion.header
      className="site-header"
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="header-inner" aria-label="Main navigation">
        <Link to="/" aria-label="Home" className="brand-link">
          <img src={logo} alt="Logo" className="brand-image" />
        </Link>
        <div className="desktop-nav">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => (isActive ? "is-active" : "")}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
        <div className="header-actions">
          <a href="https://www.linkedin.com/in/anurag-bavaria-06410b2b7/" target="_blank" rel="noreferrer" className="header-social" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <button type="button" onClick={() => setIsOpen((open) => !open)} className="menu-toggle" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={isOpen ? "close" : "open"} initial={{ rotate: -45, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 45, opacity: 0 }} transition={{ duration: 0.18 }}>
                {isOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {isOpen && (
          <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
            <button type="button" onClick={() => setIsOpen(false)} className="mobile-close" aria-label="Close menu"><FaTimes size={22} /></button>
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {navLinks.map((link, index) => (
                <motion.div key={link.label} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + index * 0.055, duration: 0.25 }}>
                  <NavLink to={link.to} end={link.to === "/"} onClick={() => setIsOpen(false)} className={({ isActive }) => (isActive ? "is-active" : "")}>
                    <span>{link.label}</span><span className="mobile-nav-line" aria-hidden="true"></span>
                  </NavLink>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

