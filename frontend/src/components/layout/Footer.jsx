import { Link } from "react-router-dom";

import {
  Video,
  Code,
  Users,
  Mail,
  ArrowUpRight,
  Heart,
  MoveUpRight,
} from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Features", href: "/#features" },
    { name: "How it works", href: "/#how-it-works" },
    { name: "About", href: "/#about" },
  ];

  const productLinks = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Create Meeting", href: "/dashboard" },
    { name: "Join Meeting", href: "/dashboard" },
    { name: "Sign In", href: "/login" },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/JEETJM",
      icon: Code,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/jm1904/",
      icon: Users,
    },
    {
      name: "Email",
      href: "mailto:jm382118@gmail.com",
      icon: Mail,
    },
  ];

  return (
    <footer className="meetora-footer" id="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand-section">
            <Link to="/" className="footer-brand">
              <span className="footer-brand-icon">
                <Video size={24} />
              </span>
              <span>Meetora</span>
            </Link>

            <p className="footer-description">
              Meet smarter. Connect better.
              <br />
              Bringing people together through seamless and meaningful video
              meetings.
            </p>

            <div className="footer-socials">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="footer-social-link"
                    aria-label={social.name}
                    title={social.name}
                    target={social.name === "Email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                  >
                    <Icon size={19} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="footer-links-column">
            <h3>Explore</h3>
            {quickLinks.map((link) => (
              <Link key={link.name} to={link.href}>
                {link.name}
              </Link>
            ))}
          </div>

          <div className="footer-links-column">
            <h3>Product</h3>
            {productLinks.map((link) => (
              <Link key={link.name} to={link.href}>
                {link.name}
              </Link>
            ))}
          </div>

          <div className="footer-contact-section">
            <h3>Stay Connected</h3>
            <p>
              Have a question or want to connect? We'd love to hear from you.
            </p>

            <a href="mailto:jm382118@gmail.com" className="footer-contact-link">
              Get in touch
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Meetora. All rights reserved.</p>

          <p className="footer-made">
            Made with <span style={{ color: "red" }}> <b>
              JM </b> </span>
            <Heart size={14} /> for better connections.
          </p>

          <a href="#top" className="footer-back-top">
            Back to top <MoveUpRight size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
