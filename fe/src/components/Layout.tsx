import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Mail, MapPin, Menu, Phone, X } from "lucide-react";
import ASSETS from "../assets";
import { SITE } from "../utils/constants";

interface LayoutProps {
  children: React.ReactNode;
  showPromo?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, showPromo = true }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (path: string) => (pathname === path ? "active" : "");

  return (
    <>
      {showPromo && (
        <div className="promo-strip" role="region" aria-label="Special Offer">
          <div className="container promo-strip-inner">
            <span className="promo-badge">Limited Offer</span>
            <span>
              Save <strong>10% OFF</strong> with CashApp, Zelle, Chime, Venmo &amp;
              PayPal + <strong>FREE US Shipping</strong>
            </span>
            <Link to="/enquiry-form">Claim Quote Now →</Link>
          </div>
        </div>
      )}

      <header className="site-header">
        <div className="container nav-inner">
          <Link to="/" className="brand-link">
            <span className="brand-logo-wrap">
              <img src={ASSETS.logo} alt={SITE.brandName} width={44} height={44} />
            </span>
            <span className="brand-text">
              <span className="brand-text-main">{SITE.brandShort}</span>
              <span className="brand-text-sub">{SITE.brandSub}</span>
            </span>
          </Link>

          <nav aria-label="Primary Navigation">
            <ul className="nav-links">
              <li>
                <Link to="/" className={isActive("/")}>Home</Link>
              </li>
              <li>
                <a href="/#parts">Parts</a>
              </li>
              <li>
                <a href="/#deliveries">Deliveries</a>
              </li>
              <li>
                <Link to="/about" className={isActive("/about")}>About</Link>
              </li>
              <li>
                <Link to="/policies" className={isActive("/policies")}>Policies</Link>
              </li>
              <li>
                <Link to="/contact" className={isActive("/contact")}>Contact</Link>
              </li>
            </ul>
          </nav>

          <div className="nav-actions">
            <a href={`tel:${SITE.phoneHref}`} className="nav-phone-btn">
              <Phone size={16} aria-hidden="true" />
              <span>{SITE.phoneDisplay}</span>
            </a>
            <Link to="/enquiry-form" className="nav-cta-btn">
              Get Free Quote
            </Link>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.target === e.currentTarget && setMenuOpen(false)}
        >
          <div className="mobile-drawer-panel">
            <div className="mobile-drawer-top">
              <span className="brand-text-main">{SITE.brandShort} Auto Parts</span>
              <button
                type="button"
                className="mobile-close-btn"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <div className="mobile-nav-list">
              <Link to="/" className={isActive("/")}>Home</Link>
              <Link to="/enquiry-form" className={isActive("/enquiry-form")}>Get Free Quote</Link>
              <Link to="/about" className={isActive("/about")}>About Us</Link>
              <Link to="/policies" className={isActive("/policies")}>Warranty &amp; Policies</Link>
              <Link to="/terms-and-conditions" className={isActive("/terms-and-conditions")}>
                Terms &amp; Conditions
              </Link>
              <Link to="/contact" className={isActive("/contact")}>Contact Us</Link>
            </div>
            <div className="mobile-drawer-ctas">
              <a href={`tel:${SITE.phoneHref}`} className="btn btn-emerald btn-block">
                Call {SITE.phoneDisplay}
              </a>
              <Link to="/enquiry-form" className="btn btn-primary btn-block">
                Request Free Quote
              </Link>
            </div>
          </div>
        </div>
      )}

      <main>{children}</main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link to="/" className="brand-link">
                <span className="brand-logo-wrap">
                  <img src={ASSETS.logo} alt={SITE.brandShort} width={44} height={44} />
                </span>
                <span className="brand-text">
                  <span className="brand-text-main">{SITE.brandShort}</span>
                  <span className="brand-text-sub">{SITE.brandSub}</span>
                </span>
              </Link>
              <p>
                Quality inspected OEM used engines, transmissions, and auto parts
                delivered free across the United States from our St Joseph, MO hub.
              </p>
            </div>

            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/enquiry-form">Get Free Quote</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Policies &amp; Info</h4>
              <ul className="footer-links">
                <li><Link to="/policies">Return &amp; Cancellation</Link></li>
                <li><Link to="/policies#warranty">Warranty Policy</Link></li>
                <li><Link to="/policies#privacy">Privacy Policy</Link></li>
                <li><Link to="/terms-and-conditions">Terms &amp; Conditions</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Contact Us</h4>
              <div className="footer-contact-item">
                <Phone size={16} aria-hidden="true" />
                <a href={`tel:${SITE.phoneHref}`}>{SITE.phoneDisplay}</a>
              </div>
              <div className="footer-contact-item">
                <Mail size={16} aria-hidden="true" />
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </div>
              <div className="footer-contact-item">
                <MapPin size={16} aria-hidden="true" />
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
                  {SITE.addressLine1}
                  <br />
                  {SITE.addressLine2}
                  <br />
                  {SITE.addressLine3}
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              &copy; {new Date().getFullYear()} {SITE.brandName}. All rights reserved.
            </span>
            <span>{SITE.hoursShort}</span>
          </div>
        </div>
      </footer>

      <div className="mobile-sticky-bar" aria-label="Quick Contact Actions">
        <a href={`tel:${SITE.phoneHref}`} className="btn btn-emerald">
          Call Now
        </a>
        <Link to="/enquiry-form" className="btn btn-primary">
          Free Quote →
        </Link>
      </div>
    </>
  );
};

export default Layout;
