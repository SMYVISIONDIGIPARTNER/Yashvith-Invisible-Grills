import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faLocationDot,
  faArrowRight,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  const footerRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const phone = "7411127312";
  const whatsapp = "917411127312";
  const email = "yashvithinvisiblegrills@gmail.com";

  useEffect(() => {
    const element = footerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const locations = [
    { city: "Mysore", state: "Karnataka, India" },
    { city: "Bangalore", state: "Karnataka, India" },
  ];

  return (
    <footer
      className={`yv-footer ${visible ? "yv-footer-visible" : ""}`}
      ref={footerRef}
    >
      {/* Animated Background */}
      <div className="yv-footer-bg-circle circle-one"></div>
      <div className="yv-footer-bg-circle circle-two"></div>

      <div className="yv-footer-main">
        <div className="yv-footer-container">

          {/* Brand */}
          <div className="yv-footer-column yv-footer-brand">
            <a href="/" className="yv-footer-logo">
              <img src="/Logo.png" alt="Yashvith Invisible Grills" />
            </a>

            <p className="yv-footer-description">
              Protect your home and loved ones with premium invisible grills.
              We provide reliable, durable and elegant safety solutions for
              modern homes and buildings.
            </p>

            <div className="yv-footer-trust">
              <FontAwesomeIcon icon={faShieldHalved} />
              <span>Safety • Quality • Trust</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="yv-footer-column yv-footer-links">
            <h3>Quick Links</h3>

            <ul>
              <li>
                <a href="/">
                  <FontAwesomeIcon icon={faArrowRight} />
                  Home
                </a>
              </li>
              <li>
                <a href="/about">
                  <FontAwesomeIcon icon={faArrowRight} />
                  About Us
                </a>
              </li>
              <li>
                <a href="/services">
                  <FontAwesomeIcon icon={faArrowRight} />
                  Services
                </a>
              </li>
              <li>
                <a href="/contact">
                  <FontAwesomeIcon icon={faArrowRight} />
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="yv-footer-column yv-footer-contact">
            <h3>Contact Information</h3>

            <a href={`tel:${phone}`} className="yv-footer-contact-item">
              <span className="yv-footer-icon">
                <FontAwesomeIcon icon={faPhone} />
              </span>
              <span>
                <small>Call Us</small>
                +91 {phone}
              </span>
            </a>

            <a href={`mailto:${email}`} className="yv-footer-contact-item">
              <span className="yv-footer-icon">
                <FontAwesomeIcon icon={faEnvelope} />
              </span>
              <span>
                <small>Email Us</small>
                {email}
              </span>
            </a>

            <a
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                "Hello Yashvith Invisible Grills! I would like to know more about your services."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="yv-footer-contact-item"
            >
              <span className="yv-footer-icon whatsapp-icon">
                <FontAwesomeIcon icon={faWhatsapp} />
              </span>
              <span>
                <small>WhatsApp</small>
                Chat With Us
              </span>
            </a>
          </div>

          {/* Locations */}
          <div className="yv-footer-column yv-footer-locations">
            <h3>Our Locations</h3>

            {locations.map((location) => (
              <div className="yv-footer-location" key={location.city}>
                <span className="yv-footer-icon">
                  <FontAwesomeIcon icon={faLocationDot} />
                </span>
                <div>
                  <strong>{location.city}</strong>
                  <p>{location.state}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="yv-footer-bottom">
        <div className="yv-footer-bottom-container">
          <p>
            © {new Date().getFullYear()} Yashvith Invisible Grills.
            All Rights Reserved.
          </p>

          <p className="yv-footer-credit">
            Developed by{" "}
            <a
              href="https://smyvisiontechnologies.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              SMYVISION TECHNOLOGIES
            </a>
          </p>
        </div>
      </div>

      <style>{`
        .yv-footer {
          position: relative;
          width: 100%;
          overflow: hidden;
          isolation: isolate;
          background: #081526;
          color: #d7e1ed;
          font-family: inherit;
        }

        .yv-footer-main {
          position: relative;
          z-index: 2;
          padding: 70px 6% 60px;
        }

        .yv-footer-container {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.35fr 0.8fr 1.2fr 0.9fr;
          gap: 45px;
        }

        /* Scroll reveal */
        .yv-footer-column {
          opacity: 0;
          transform: translateY(35px);
          transition:
            opacity 0.8s ease,
            transform 0.8s cubic-bezier(.2,.7,.2,1);
        }

        .yv-footer-visible .yv-footer-column {
          opacity: 1;
          transform: translateY(0);
        }

        .yv-footer-visible .yv-footer-column:nth-child(1) {
          transition-delay: 0.1s;
        }

        .yv-footer-visible .yv-footer-column:nth-child(2) {
          transition-delay: 0.25s;
        }

        .yv-footer-visible .yv-footer-column:nth-child(3) {
          transition-delay: 0.4s;
        }

        .yv-footer-visible .yv-footer-column:nth-child(4) {
          transition-delay: 0.55s;
        }

        /* Background circles */
        .yv-footer-bg-circle {
          position: absolute;
          z-index: -1;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(2px);
          border: 1px solid rgba(244,166,35,0.12);
          animation: yvFooterFloat 9s ease-in-out infinite alternate;
        }

        .circle-one {
          width: 380px;
          height: 380px;
          top: -180px;
          right: -100px;
        }

        .circle-two {
          width: 280px;
          height: 280px;
          bottom: -160px;
          left: -100px;
          animation-delay: 2s;
        }

        @keyframes yvFooterFloat {
          from {
            transform: translate3d(0, 0, 0) scale(1);
          }
          to {
            transform: translate3d(15px, -20px, 0) scale(1.08);
          }
        }

        /* Brand */
        .yv-footer-logo {
          display: inline-block;
          margin-bottom: 18px;
          transition: transform 0.4s ease;
        }

        .yv-footer-logo:hover {
          transform: scale(1.04);
        }

        .yv-footer-logo img {
          width: 220px;
          max-width: 100%;
          height: auto;
          object-fit: contain;
        }

        .yv-footer-description {
          color: #aab9ca;
          font-size: 14px;
          line-height: 1.9;
          margin: 0 0 20px;
        }

        .yv-footer-trust {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #f4a623;
          font-size: 13px;
          font-weight: 600;
          transition: transform 0.3s ease;
        }

        .yv-footer-trust:hover {
          transform: translateX(5px);
        }

        /* Headings */
        .yv-footer h3 {
          color: #ffffff;
          font-size: 18px;
          font-weight: 700;
          margin: 8px 0 27px;
          position: relative;
          padding-bottom: 14px;
        }

        .yv-footer h3::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 42px;
          height: 3px;
          background: #f4a623;
          border-radius: 5px;
          transition: width 0.4s ease;
        }

        .yv-footer-column:hover h3::after {
          width: 75px;
        }

        /* Quick links */
        .yv-footer-links ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .yv-footer-links li {
          margin-bottom: 17px;
        }

        .yv-footer-links a {
          color: #b9c7d7;
          text-decoration: none;
          font-size: 14px;
          display: flex;
          align-items: center;
          gap: 11px;
          transition: color 0.3s ease, transform 0.3s ease;
        }

        .yv-footer-links a svg {
          font-size: 11px;
          color: #f4a623;
          transition: transform 0.3s ease;
        }

        .yv-footer-links a:hover {
          color: #f4a623;
          transform: translateX(6px);
        }

        .yv-footer-links a:hover svg {
          transform: translateX(4px);
        }

        /* Contact */
        .yv-footer-contact-item {
          display: flex;
          align-items: center;
          gap: 13px;
          text-decoration: none;
          color: #d7e1ed;
          margin-bottom: 20px;
          font-size: 13px;
          overflow-wrap: anywhere;
          transition: transform 0.3s ease, color 0.3s ease;
        }

        .yv-footer-contact-item:hover {
          color: #f4a623;
          transform: translateX(5px);
        }

        .yv-footer-contact-item small {
          display: block;
          color: #8295aa;
          font-size: 12px;
          margin-bottom: 5px;
        }

        .yv-footer-icon {
          width: 41px;
          min-width: 41px;
          height: 41px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.08);
          color: #f4a623;
          border-radius: 10px;
          font-size: 15px;
          transition:
            background 0.3s ease,
            color 0.3s ease,
            transform 0.3s ease;
        }

        .yv-footer-contact-item:hover .yv-footer-icon,
        .yv-footer-location:hover .yv-footer-icon {
          background: #f4a623;
          color: #081526;
          transform: rotate(-8deg) scale(1.08);
        }

        .yv-footer-contact-item .whatsapp-icon {
          color: #25d366;
        }

        .yv-footer-contact-item:hover .whatsapp-icon {
          background: #25d366;
          color: #ffffff;
        }

        /* Locations */
        .yv-footer-location {
          display: flex;
          gap: 13px;
          align-items: center;
          margin-bottom: 20px;
          transition: transform 0.3s ease;
        }

        .yv-footer-location:hover {
          transform: translateX(5px);
        }

        .yv-footer-location strong {
          color: #ffffff;
          font-size: 14px;
        }

        .yv-footer-location p {
          color: #aab9ca;
          font-size: 13px;
          margin: 5px 0 0;
        }

        /* Bottom section */
        .yv-footer-bottom {
          position: relative;
          z-index: 2;
          background: #050e1b;
          border-top: 1px solid rgba(255,255,255,0.09);
          padding: 22px 6%;
          opacity: 0;
          transform: translateY(15px);
          transition: opacity 0.8s ease 0.5s, transform 0.8s ease 0.5s;
        }

        .yv-footer-visible .yv-footer-bottom {
          opacity: 1;
          transform: translateY(0);
        }

        .yv-footer-bottom-container {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        .yv-footer-bottom p {
          margin: 0;
          color: #91a2b6;
          font-size: 13px;
          line-height: 1.7;
        }

        .yv-footer-credit a {
          color: #f4a623;
          text-decoration: none;
          font-weight: 700;
          transition: color 0.3s ease;
        }

        .yv-footer-credit a:hover {
          color: #ffffff;
        }

        /* Responsive */
        @media (max-width: 1050px) {
          .yv-footer-container {
            grid-template-columns: repeat(2, 1fr);
            gap: 45px;
          }
        }

        @media (max-width: 600px) {
          .yv-footer-main {
            padding: 48px 22px 38px;
          }

          .yv-footer-container {
            grid-template-columns: 1fr;
            gap: 34px;
          }

          .yv-footer-logo img {
            width: 195px;
          }

          .yv-footer h3 {
            margin-bottom: 22px;
          }

          .yv-footer-bottom {
            padding: 20px;
          }

          .yv-footer-bottom-container {
            flex-direction: column;
            text-align: center;
            gap: 10px;
          }

          .yv-footer-bottom p {
            font-size: 12px;
          }
        }

        /* Accessibility */
        @media (prefers-reduced-motion: reduce) {
          .yv-footer *,
          .yv-footer *::before,
          .yv-footer *::after {
            animation: none !important;
            transition: none !important;
            scroll-behavior: auto !important;
          }

          .yv-footer-column,
          .yv-footer-bottom {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;