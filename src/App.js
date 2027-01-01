
import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Services from "./components/Services";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";

// Contact Details
const PHONE = "7411127312";
const WHATSAPP = "917411127312";

// Scroll to top whenever route changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

// Floating Call and WhatsApp Buttons
function FloatingContactButtons() {
  return (
    <>
      <style>{`
        .yv-floating-contact {
          position: fixed;
          right: 22px;
          bottom: 25px;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .yv-floating-contact a {
          width: 55px;
          height: 55px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          color: #fff;
          font-size: 23px;
          text-decoration: none;
          box-shadow: 0 5px 20px rgba(0,0,0,.2);
          transition: all .3s ease;
          position: relative;
        }

        .yv-floating-call {
          background: #101d35;
          border: 2px solid #d5a84c;
        }

        .yv-floating-whatsapp {
          background: #20c76a;
          border: 2px solid #fff;
        }

        .yv-floating-contact a:hover {
          transform: translateY(-5px) scale(1.08);
          box-shadow: 0 10px 25px rgba(0,0,0,.25);
        }

        .yv-floating-contact a::before {
          content: attr(data-tooltip);
          position: absolute;
          right: 68px;
          white-space: nowrap;
          background: #101d35;
          color: #fff;
          font-family: Arial, sans-serif;
          font-size: 12px;
          font-weight: 600;
          padding: 9px 13px;
          border-radius: 5px;
          opacity: 0;
          visibility: hidden;
          transform: translateX(8px);
          transition: .3s ease;
          pointer-events: none;
        }

        .yv-floating-contact a:hover::before {
          opacity: 1;
          visibility: visible;
          transform: translateX(0);
        }

        @media (max-width: 600px) {
          .yv-floating-contact {
            right: 14px;
            bottom: 18px;
            gap: 11px;
          }

          .yv-floating-contact a {
            width: 49px;
            height: 49px;
            font-size: 21px;
          }

          .yv-floating-contact a::before {
            display: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .yv-floating-contact a {
            transition: none;
          }
        }
      `}</style>

      <div className="yv-floating-contact">
        <a
          href={`tel:+91${PHONE}`}
          className="yv-floating-call"
          aria-label="Call Yashvith Invisible Grills"
          data-tooltip="Call Now"
        >
          <FontAwesomeIcon icon={faPhone} />
        </a>

        <a
          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
            "Hello Yashvith Invisible Grills! I would like to enquire about your services."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="yv-floating-whatsapp"
          aria-label="Chat with Yashvith Invisible Grills on WhatsApp"
          data-tooltip="WhatsApp Us"
        >
          <FontAwesomeIcon icon={faWhatsapp} />
        </a>
      </div>
    </>
  );
}

// Main Application
function App() {
  return (
    <>
      <ScrollToTop />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>

      <Footer />

      <FloatingContactButtons />
    </>
  );
}

export default App;
