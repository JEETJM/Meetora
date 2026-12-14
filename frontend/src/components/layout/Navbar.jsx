import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  Video,
  Menu,
  X,
  LayoutDashboard,
  UserRound,
  LogOut,
  ChevronDown,
  Sparkles,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const { user, isAuthenticated, logout } = useAuth();

  const location = useLocation();
  const navigate = useNavigate();

  const isLoggedIn = Boolean(isAuthenticated && user);

  useEffect(() => {
    setMenuOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    setMenuOpen(false);
    navigate("/");
  };

  const displayName = user?.name || "My Account";
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const navItems = [
    { label: "Features", href: "/#features" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "About", href: "/#about" },
  ];

  return (
    <header className="meetora-navbar">
      <nav className="navbar-inner">
        {/* BRAND */}

        <Link to="/" className="meetora-brand" aria-label="Meetora Home">
          <span className="meetora-brand-icon">
            <Video size={22} strokeWidth={2.4} />
          </span>

          <span className="meetora-brand-text">
            Meetora<span>.</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}

        <div className={`meetora-nav-links ${menuOpen ? "active" : ""}`}>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="meetora-nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}

          {isLoggedIn && (
            <Link
              to="/dashboard"
              className="meetora-mobile-dashboard"
              onClick={() => setMenuOpen(false)}
            >
              <LayoutDashboard size={17} />
              Dashboard
            </Link>
          )}

          {/* MOBILE AUTH ACTIONS */}

          {!isLoggedIn && (
            <div className="meetora-mobile-auth">
              <Link
                to="/login"
                className="meetora-mobile-login"
                onClick={() => setMenuOpen(false)}
              >
                Log in
              </Link>

              <Link
                to="/register"
                className="meetora-mobile-signup"
                onClick={() => setMenuOpen(false)}
              >
                Get started
              </Link>
            </div>
          )}
        </div>

        {/* DESKTOP ACTIONS */}

        <div className="meetora-nav-actions">
          {isLoggedIn ?
            <>
              <Link to="/dashboard" className="meetora-dashboard-link">
                <LayoutDashboard size={17} />
                Dashboard
              </Link>

              <div className="meetora-profile-wrapper">
                <button
                  type="button"
                  className="meetora-profile-button"
                  onClick={() => setProfileOpen(!profileOpen)}
                  aria-expanded={profileOpen}
                >
                  <span className="meetora-avatar">
                    {initials || <UserRound size={18} />}
                  </span>

                  <span className="meetora-profile-name">{displayName}</span>

                  <ChevronDown
                    size={15}
                    className={profileOpen ? "rotate" : ""}
                  />
                </button>

                {profileOpen && (
                  <div className="meetora-profile-menu">
                    <div className="meetora-profile-info">
                      <strong>{displayName}</strong>
                      <span>{user?.email || "Meetora Member"}</span>
                    </div>

                    <div className="meetora-profile-divider" />

                    <Link
                      to="/dashboard"
                      className="meetora-profile-item"
                      onClick={() => setProfileOpen(false)}
                    >
                      <LayoutDashboard size={17} />
                      My Dashboard
                    </Link>

                    <button
                      type="button"
                      className="meetora-profile-item logout"
                      onClick={handleLogout}
                    >
                      <LogOut size={17} />
                      Log out
                    </button>
                  </div>
                )}
              </div>
            </>
          : <>
              <Link to="/login" className="meetora-login-link">
                Log in
              </Link>

              <Link to="/register" className="meetora-get-started">
                <Sparkles size={16} />
                Get started
              </Link>
            </>
          }
        </div>

        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          className="meetora-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ?
            <X size={23} />
          : <Menu size={23} />}
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
