
import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faPhone,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const phoneNumber = "7411127312";
  const whatsappNumber = "917411127312";

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Yashvith Invisible Grills! I would like to enquire about your invisible grills services."
  )}`;

  const navLinks = [
    ["Home", "/"],
    ["About", "/about"],
    ["Services", "/services"],
    ["Contact Us", "/contact"],
  ];

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        /* MAIN NAVBAR */

        .yv-navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 90px;
          z-index: 10000;
          background: rgba(255,255,255,.97);
          backdrop-filter: blur(14px);
          border-bottom: 1px solid #edf0f4;
          box-shadow: 0 3px 18px rgba(20,40,70,.07);
        }

        .yv-nav-container {
          width: 100%;
          max-width: 1500px;
          height: 100%;
          margin: auto;
          padding: 0 45px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        /* LOGO */

        .yv-logo {
          display: flex;
          align-items: center;
          flex-shrink: 0;
          text-decoration: none;
        }

        .yv-logo img {
          display: block;
          width: 265px;
          height: 85px;
          object-fit: contain;
        }

        /* DESKTOP LINKS */

        .yv-nav-links {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 36px;
          flex: 1;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .yv-nav-links li {
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .yv-nav-links > li > a {
          position: relative;
          display: inline-flex;
          padding: 12px 0;
          color: #26344a;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          white-space: nowrap;
          transition: color .3s ease;
        }

        .yv-nav-links > li > a::after {
          content: "";
          position: absolute;
          width: 0;
          height: 3px;
          left: 0;
          bottom: 3px;
          border-radius: 5px;
          background: linear-gradient(90deg,#0878d1,#00a878);
          transition: width .3s ease;
        }

        .yv-nav-links > li > a:hover,
        .yv-nav-links > li > a.active {
          color: #0878d1;
        }

        .yv-nav-links > li > a:hover::after,
        .yv-nav-links > li > a.active::after {
          width: 100%;
        }

        /* DESKTOP CALL */

        .yv-desktop-call {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px 23px;
          flex-shrink: 0;
          color: white;
          background: linear-gradient(135deg,#0878d1,#0755a3);
          border-radius: 50px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          box-shadow: 0 5px 15px rgba(8,120,209,.18);
          transition: all .3s ease;
        }

        .yv-desktop-call:hover {
          color: white;
          background: linear-gradient(135deg,#00a878,#00875e);
          transform: translateY(-2px);
        }

        /* MOBILE CALL ICON */

        .yv-mobile-call {
          display: none;
          width: 42px;
          height: 42px;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border-radius: 50%;
          color: white;
          background: linear-gradient(135deg,#0878d1,#0755a3);
          text-decoration: none;
          font-size: 17px;
          box-shadow: 0 4px 12px rgba(8,120,209,.2);
          transition: all .3s ease;
        }

        .yv-mobile-call:hover {
          color: white;
          transform: scale(1.06);
        }

        /* HAMBURGER */

        .yv-menu-toggle {
          display: none;
          width: 45px;
          height: 45px;
          border: 1px solid #e0eaf5;
          border-radius: 11px;
          background: #f1f7fd;
          cursor: pointer;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 5px;
          flex-shrink: 0;
          z-index: 10003;
        }

        .yv-menu-toggle span {
          width: 22px;
          height: 2.5px;
          border-radius: 5px;
          background: #075ca8;
          transition: transform .35s ease, opacity .25s ease;
        }

        .yv-menu-toggle.open span:nth-child(1) {
          transform: translateY(7.5px) rotate(45deg);
        }

        .yv-menu-toggle.open span:nth-child(2) {
          opacity: 0;
          transform: scaleX(0);
        }

        .yv-menu-toggle.open span:nth-child(3) {
          transform: translateY(-7.5px) rotate(-45deg);
        }

        /* OVERLAY */

        .yv-overlay {
          position: fixed;
          inset: 0;
          z-index: 10001;
          background: rgba(10,25,45,.52);
          backdrop-filter: blur(3px);
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: all .35s ease;
        }

        .yv-overlay.overlay-active {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
        }

        .yv-mobile-actions {
          display: none;
        }

        /* LAPTOP */

        @media (max-width: 1150px) and (min-width: 769px) {
          .yv-nav-container {
            padding: 0 25px;
            gap: 20px;
          }

          .yv-logo img {
            width: 225px;
          }

          .yv-nav-links {
            gap: 23px;
          }

          .yv-nav-links > li > a {
            font-size: 14px;
          }

          .yv-desktop-call {
            padding: 12px 17px;
          }
        }

        /* MOBILE */

        @media (max-width: 768px) {
          .yv-navbar {
            height: 76px;
          }

          .yv-nav-container {
            position: relative;
            padding: 0 12px;
            gap: 0;
            justify-content: space-between;
          }

          /* LEFT CALL ICON */

          .yv-mobile-call {
            display: inline-flex;
            width: 40px;
            height: 40px;
          }

          .yv-desktop-call {
            display: none;
          }

          /* PERFECT CENTER LOGO */

          .yv-logo {
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            width: max-content;
            max-width: calc(100% - 125px);
            justify-content: center;
          }

          .yv-logo img {
            width: 205px;
            max-width: 100%;
            height: 70px;
            object-fit: contain;
          }

          /* RIGHT HAMBURGER */

          .yv-menu-toggle {
            display: flex;
            width: 42px;
            height: 42px;
            margin-left: auto;
          }

          /* SLIDE IN PANEL */

          .yv-nav-links {
            position: fixed;
            top: 0;
            right: 0;
            width: min(350px,88%);
            height: 100vh;
            height: 100dvh;
            margin: 0;
            padding: 105px 27px 35px;
            background: white;
            display: flex;
            flex-direction: column;
            align-items: stretch;
            justify-content: flex-start;
            gap: 0;
            flex: none;
            z-index: 10002;
            overflow-y: auto;
            transform: translateX(105%);
            visibility: hidden;
            box-shadow: -10px 0 35px rgba(0,0,0,.12);
            transition: transform .4s cubic-bezier(.77,0,.175,1),
                        visibility .4s ease;
          }

          .yv-nav-links.menu-active {
            transform: translateX(0);
            visibility: visible;
          }

          .yv-nav-links li {
            width: 100%;
            border-bottom: 1px solid #edf0f5;
            opacity: 0;
            transform: translateX(20px);
            transition: opacity .35s ease, transform .35s ease;
          }

          .yv-nav-links.menu-active li {
            opacity: 1;
            transform: translateX(0);
          }

          .yv-nav-links.menu-active li:nth-child(1) {
            transition-delay: .07s;
          }

          .yv-nav-links.menu-active li:nth-child(2) {
            transition-delay: .12s;
          }

          .yv-nav-links.menu-active li:nth-child(3) {
            transition-delay: .17s;
          }

          .yv-nav-links.menu-active li:nth-child(4) {
            transition-delay: .22s;
          }

          .yv-nav-links.menu-active li:nth-child(5) {
            transition-delay: .27s;
          }

          .yv-nav-links > li > a {
            display: flex;
            width: 100%;
            padding: 19px 5px;
            font-size: 16px;
          }

          /* MOBILE CONTACT CARDS */

          .yv-mobile-actions {
            display: flex !important;
            flex-direction: column;
            gap: 14px;
            margin-top: 28px;
            border: none !important;
          }

          .yv-contact-card {
            display: flex;
            align-items: center;
            width: 100%;
            gap: 13px;
            padding: 16px;
            border-radius: 16px;
            color: white;
            text-decoration: none;
            transition: transform .3s ease;
            box-shadow: 0 6px 16px rgba(0,0,0,.1);
          }

          .yv-contact-card:hover {
            color: white;
            transform: translateY(-3px);
          }

          .yv-contact-card.call-card {
            background: linear-gradient(120deg,#0878d1,#0755a3);
          }

          .yv-contact-card.whatsapp-card {
            background: linear-gradient(120deg,#23c96d,#119b50);
          }

          .yv-contact-icon {
            width: 43px;
            height: 43px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            background: rgba(255,255,255,.19);
            border-radius: 12px;
            font-size: 20px;
          }

          .yv-contact-content {
            display: flex;
            flex-direction: column;
            gap: 4px;
            flex: 1;
            min-width: 0;
          }

          .yv-contact-content strong {
            font-size: 14px;
            font-weight: 800;
          }

          .yv-contact-content small {
            font-size: 11px;
            opacity: .9;
            line-height: 1.5;
            overflow-wrap: anywhere;
          }

          .yv-contact-arrow {
            font-size: 15px;
          }
        }

        /* SMALL MOBILE */

        @media (max-width: 420px) {
          .yv-nav-container {
            padding: 0 10px;
          }

          .yv-logo {
            max-width: calc(100% - 112px);
          }

          .yv-logo img {
            width: 185px;
            height: 68px;
          }

          .yv-mobile-call {
            width: 38px;
            height: 38px;
          }

          .yv-menu-toggle {
            width: 40px;
            height: 40px;
          }
        }

        @media (max-width: 350px) {
          .yv-logo img {
            width: 155px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .yv-navbar *,
          .yv-overlay {
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <header className="yv-navbar">
        <div className="yv-nav-container">

          {/* MOBILE CALL ICON - LEFT */}

          <a
            href={`tel:${phoneNumber}`}
            className="yv-mobile-call"
            aria-label="Call Yashvith Invisible Grills"
          >
            <FontAwesomeIcon icon={faPhone} />
          </a>

          {/* LOGO - LEFT DESKTOP / CENTER MOBILE */}

          <Link
            to="/"
            className="yv-logo"
            aria-label="Yashvith Invisible Grills Home"
          >
            <img
              src="/Logo.png"
              alt="Yashvith Invisible Grills Mysore"
            />
          </Link>

          {/* NAVIGATION */}

          <ul
            id="yv-navigation"
            className={`yv-nav-links ${
              menuOpen ? "menu-active" : ""
            }`}
          >
            {navLinks.map(([name, path]) => (
              <li key={path}>
                <NavLink
                  to={path}
                  end={path === "/"}
                  onClick={() => setMenuOpen(false)}
                >
                  {name}
                </NavLink>
              </li>
            ))}

            {/* MOBILE CONTACT OPTIONS */}

            <li className="yv-mobile-actions">

              <a
                href={`tel:${phoneNumber}`}
                className="yv-contact-card call-card"
                onClick={() => setMenuOpen(false)}
              >
                <span className="yv-contact-icon">
                  <FontAwesomeIcon icon={faPhone} />
                </span>

                <span className="yv-contact-content">
                  <strong>Call Now</strong>
                  <small>Speak with our team · {phoneNumber}</small>
                </span>

                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="yv-contact-arrow"
                />
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="yv-contact-card whatsapp-card"
                onClick={() => setMenuOpen(false)}
              >
                <span className="yv-contact-icon">
                  <FontAwesomeIcon icon={faWhatsapp} />
                </span>

                <span className="yv-contact-content">
                  <strong>Chat on WhatsApp</strong>
                  <small>Send your enquiry instantly</small>
                </span>

                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="yv-contact-arrow"
                />
              </a>

            </li>
          </ul>

          {/* DESKTOP CALL BUTTON */}

          <a
            href={`tel:${phoneNumber}`}
            className="yv-desktop-call"
          >
            <FontAwesomeIcon icon={faPhone} />
            Call Now
          </a>

          {/* HAMBURGER - RIGHT MOBILE */}

          <button
            type="button"
            className={`yv-menu-toggle ${
              menuOpen ? "open" : ""
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="yv-navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>

        {/* OVERLAY */}

        <div
          className={`yv-overlay ${
            menuOpen ? "overlay-active" : ""
          }`}
          onClick={() => setMenuOpen(false)}
        />
      </header>
    </>
  );
};

export default Navbar;
