import { Video, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="/" className="brand">
        <span className="brand-icon">
          <Video size={23} />
        </span>
        <span>Meetora</span>
      </a>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <a href="#features" onClick={() => setMenuOpen(false)}>
          Features
        </a>
        <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
          How it works
        </a>
        <a href="#about" onClick={() => setMenuOpen(false)}>
          About
        </a>
      </div>

      <div className="nav-actions">
        <a href="/login" className="login-link">
          Log in
        </a>
        <a href="/register" className="btn btn-primary nav-signup">
          Get started
        </a>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ?
          <X />
        : <Menu />}
      </button>
    </nav>
  );
}

export default Navbar;
