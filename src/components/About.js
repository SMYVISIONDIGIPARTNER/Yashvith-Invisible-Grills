
import React, { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import {
  faShieldHalved,
  faEye,
  faBullseye,
  faAward,
  faLightbulb,
  faCheckCircle,
  faArrowRight,
  faPhone,
  faStar,
  faGem,
  faHeart,
} from "@fortawesome/free-solid-svg-icons";

const PHONE = "7411127312";
const WHATSAPP = "917411127312";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

const About = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(".yv-about-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("yv-about-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const highlights = [
    "High-quality invisible grill solutions",
    "Carefully selected materials",
    "Customised solutions for every space",
    "Professional installation support",
    "Safety with an elegant appearance",
  ];

  const values = [
    {
      icon: faShieldHalved,
      title: "Safety First",
      description:
        "We focus on providing reliable invisible grill solutions that help improve safety for families, children and pets.",
    },
    {
      icon: faGem,
      title: "Quality Materials",
      description:
        "We believe in quality workmanship and carefully selected materials for dependable and attractive installations.",
    },
    {
      icon: faLightbulb,
      title: "Modern Solutions",
      description:
        "Our solutions are designed to complement modern architecture while maintaining open views and natural light.",
    },
    {
      icon: faHeart,
      title: "Customer Commitment",
      description:
        "We work to understand every customer's requirements and provide solutions suited to their individual spaces.",
    },
  ];

  const objectives = [
    {
      icon: faAward,
      title: "Our Commitment",
      description:
        "Yashvith Invisible Grills is dedicated to providing high-quality invisible grill solutions that meet our customers' expectations.",
    },
    {
      icon: faBullseye,
      title: "Our Mission",
      description:
        "To deliver top-notch invisible grill systems through quality products, professional workmanship and customer-focused service.",
    },
    {
      icon: faEye,
      title: "Our Vision",
      description:
        "To become a leading provider of invisible grill systems by offering innovative, dependable and elegant safety solutions.",
    },
    {
      icon: faStar,
      title: "Our Objective",
      description:
        "To continuously improve our solutions and contribute to a safer living environment without compromising modern design.",
    },
  ];

  return (
    <div className="yv-about-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');

        .yv-about-page {
          --yv-navy: #101d35;
          --yv-navy-dark: #091326;
          --yv-gold: #d5a84c;
          --yv-gold-light: #f0d18a;
          --yv-text: #263247;
          --yv-muted: #68758a;
          --yv-white: #ffffff;

          font-family: "Manrope", sans-serif;
          font-size: 16px;
          color: var(--yv-text);
          background: #ffffff;
          overflow: hidden;
        }

        .yv-about-page * {
          box-sizing: border-box;
        }

        .yv-about-container {
          width: min(1160px, 92%);
          margin: 0 auto;
        }

        /* REVEAL ANIMATION */

        .yv-about-reveal {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity .75s ease, transform .75s ease;
        }

        .yv-about-reveal.yv-about-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* HERO SECTION */

        .yv-about-hero {
          min-height: 450px;
          position: relative;
          display: flex;
          align-items: center;
          overflow: hidden;
          background:
            linear-gradient(90deg, rgba(7,17,35,.96), rgba(12,27,49,.86)),
            url("/images/hero2.webp")
            center/cover no-repeat;
        }

        .yv-about-hero::before {
          content: "";
          position: absolute;
          width: 420px;
          height: 420px;
          border: 1px solid rgba(213,168,76,.2);
          border-radius: 50%;
          right: -100px;
          top: -170px;
          box-shadow:
            0 0 0 45px rgba(213,168,76,.035),
            0 0 0 90px rgba(213,168,76,.025);
        }

        .yv-about-hero-content {
          position: relative;
          z-index: 1;
          padding: 95px 0;
          color: white;
        }

        .yv-about-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--yv-gold-light);
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 20px;
        }

        .yv-about-eyebrow::before {
          content: "";
          width: 35px;
          height: 2px;
          background: var(--yv-gold);
        }

        .yv-about-hero h1 {
          font-size: clamp(42px, 6vw, 72px);
          line-height: 1.2;
          max-width: 850px;
          margin: 0 0 22px;
          font-weight: 800;
          letter-spacing: -2px;
        }

        .yv-about-hero h1 span {
          color: var(--yv-gold-light);
        }

        .yv-about-hero p {
          max-width: 700px;
          color: rgba(255,255,255,.82);
          font-size: 18px;
          line-height: 1.9;
          margin: 0;
          font-weight: 500;
        }

        .yv-about-breadcrumb {
          margin-top: 30px;
          font-size: 15px;
          color: rgba(255,255,255,.75);
          font-weight: 600;
        }

        .yv-about-breadcrumb span {
          color: var(--yv-gold-light);
          margin: 0 10px;
        }

        /* INTRODUCTION SECTION */

        .yv-about-intro {
          padding: 110px 0;
          background: #fff;
        }

        .yv-about-intro-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 65px;
          align-items: center;
        }

        .yv-about-image-wrap {
          position: relative;
          padding: 0 25px 25px 0;
        }

        .yv-about-main-image {
          width: 100%;
          height: 490px;
          object-fit: cover;
          border-radius: 12px;
          display: block;
          box-shadow: 0 20px 55px rgba(12,27,49,.15);
        }

        .yv-about-image-wrap::after {
          content: "";
          position: absolute;
          width: 65%;
          height: 65%;
          right: 0;
          bottom: 0;
          border-right: 5px solid var(--yv-gold);
          border-bottom: 5px solid var(--yv-gold);
          border-radius: 0 0 12px 0;
          pointer-events: none;
        }

        .yv-about-image-badge {
          position: absolute;
          bottom: 45px;
          left: -20px;
          background: var(--yv-navy);
          color: white;
          padding: 21px 25px;
          border-radius: 8px;
          box-shadow: 0 12px 30px rgba(9,19,38,.2);
          z-index: 2;
        }

        .yv-about-image-badge strong {
          display: block;
          color: var(--yv-gold-light);
          font-size: 21px;
          margin-bottom: 5px;
          font-weight: 800;
        }

        .yv-about-image-badge span {
          font-size: 13px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        /* SECTION HEADINGS */

        .yv-about-section-label {
          color: #b88932;
          font-size: 14px;
          letter-spacing: 2px;
          font-weight: 800;
          text-transform: uppercase;
          display: block;
          margin-bottom: 15px;
        }

        .yv-about-heading {
          color: var(--yv-navy);
          font-size: clamp(32px, 4vw, 46px);
          line-height: 1.3;
          font-weight: 800;
          margin: 0 0 22px;
          letter-spacing: -1px;
        }

        .yv-about-heading span {
          color: #bd913e;
        }

        .yv-about-description {
          font-size: 16px;
          line-height: 1.95;
          color: var(--yv-muted);
          margin: 0 0 19px;
          font-weight: 500;
        }

        /* CHECKLIST */

        .yv-about-checklist {
          list-style: none;
          padding: 0;
          margin: 28px 0 32px;
          display: grid;
          gap: 15px;
        }

        .yv-about-checklist li {
          display: flex;
          align-items: flex-start;
          gap: 13px;
          color: #344156;
          font-size: 15px;
          line-height: 1.7;
          font-weight: 700;
        }

        .yv-about-checklist svg {
          color: #bd913e;
          margin-top: 5px;
          flex-shrink: 0;
        }

        /* BUTTONS */

        .yv-about-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          padding: 16px 27px;
          border-radius: 5px;
          text-decoration: none;
          background: var(--yv-gold);
          color: #101d35;
          font-size: 15px;
          font-weight: 800;
          transition: .3s ease;
        }

        .yv-about-btn:hover {
          background: var(--yv-navy);
          color: white;
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(16,29,53,.2);
        }

        /* VALUES SECTION */

        .yv-about-values {
          padding: 100px 0;
          background: #f5f7fa;
        }

        .yv-about-center-heading {
          text-align: center;
          max-width: 760px;
          margin: 0 auto 52px;
        }

        .yv-about-center-heading .yv-about-heading {
          margin-bottom: 15px;
        }

        .yv-about-center-heading p {
          color: var(--yv-muted);
          font-size: 16px;
          line-height: 1.9;
          margin: 0;
          font-weight: 500;
        }

        .yv-about-values-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .yv-about-value-card {
          background: white;
          padding: 35px 25px;
          border-radius: 10px;
          border: 1px solid #edf0f4;
          transition: .35s ease;
          position: relative;
          overflow: hidden;
        }

        .yv-about-value-card::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          width: 0;
          height: 3px;
          background: var(--yv-gold);
          transition: .35s ease;
        }

        .yv-about-value-card:hover {
          transform: translateY(-9px);
          box-shadow: 0 18px 40px rgba(16,29,53,.09);
        }

        .yv-about-value-card:hover::before {
          width: 100%;
        }

        .yv-about-value-icon {
          width: 58px;
          height: 58px;
          display: grid;
          place-items: center;
          border-radius: 9px;
          background: #fbf4e6;
          color: #b88932;
          font-size: 23px;
          margin-bottom: 24px;
        }

        .yv-about-value-card h3 {
          color: var(--yv-navy);
          font-size: 19px;
          line-height: 1.5;
          margin: 0 0 13px;
          font-weight: 800;
        }

        .yv-about-value-card p {
          color: var(--yv-muted);
          font-size: 14px;
          line-height: 1.9;
          margin: 0;
          font-weight: 500;
        }

        /* MISSION AND VISION */

        .yv-about-purpose {
          padding: 110px 0;
          background: white;
        }

        .yv-about-purpose-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .yv-about-purpose-card {
          display: flex;
          gap: 22px;
          padding: 32px;
          border: 1px solid #e9edf2;
          border-radius: 10px;
          transition: .3s ease;
        }

        .yv-about-purpose-card:hover {
          border-color: var(--yv-gold);
          box-shadow: 0 15px 35px rgba(16,29,53,.07);
          transform: translateY(-5px);
        }

        .yv-about-purpose-icon {
          flex-shrink: 0;
          width: 56px;
          height: 56px;
          display: grid;
          place-items: center;
          background: var(--yv-navy);
          color: var(--yv-gold-light);
          border-radius: 8px;
          font-size: 22px;
        }

        .yv-about-purpose-card h3 {
          color: var(--yv-navy);
          font-size: 19px;
          margin: 2px 0 12px;
          font-weight: 800;
        }

        .yv-about-purpose-card p {
          color: var(--yv-muted);
          font-size: 15px;
          line-height: 1.9;
          margin: 0;
          font-weight: 500;
        }

        /* CONTACT CTA */

        .yv-about-cta {
          padding: 85px 0;
          background:
            linear-gradient(100deg, rgba(7,17,35,.97), rgba(16,36,65,.93)),
            url("/images/hero2.webp")
            center/cover;
          color: white;
          text-align: center;
        }

        .yv-about-cta h2 {
          font-size: clamp(30px, 4vw, 45px);
          line-height: 1.3;
          margin: 0 0 18px;
          font-weight: 800;
          letter-spacing: -1px;
        }

        .yv-about-cta h2 span {
          color: var(--yv-gold-light);
        }

        .yv-about-cta p {
          max-width: 700px;
          margin: 0 auto 30px;
          color: rgba(255,255,255,.8);
          font-size: 16px;
          line-height: 1.9;
          font-weight: 500;
        }

        .yv-about-cta-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        .yv-about-cta .yv-about-btn {
          background: var(--yv-gold);
        }

        .yv-about-cta .yv-about-btn-outline {
          background: transparent;
          border: 1px solid rgba(255,255,255,.55);
          color: white;
        }

        .yv-about-cta .yv-about-btn-outline:hover {
          background: white;
          color: var(--yv-navy);
        }

        /* TABLET RESPONSIVE */

        @media (max-width: 950px) {
          .yv-about-values-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .yv-about-intro-grid {
            gap: 38px;
          }

          .yv-about-main-image {
            height: 420px;
          }
        }

        /* MOBILE RESPONSIVE */

        @media (max-width: 700px) {
          .yv-about-hero {
            min-height: 380px;
          }

          .yv-about-hero-content {
            padding: 75px 0;
          }

          .yv-about-eyebrow {
            font-size: 12px;
            letter-spacing: 1.5px;
          }

          .yv-about-hero h1 {
            font-size: 38px;
            line-height: 1.25;
            letter-spacing: -1px;
          }

          .yv-about-hero p {
            font-size: 16px;
          }

          .yv-about-intro,
          .yv-about-values,
          .yv-about-purpose {
            padding: 75px 0;
          }

          .yv-about-intro-grid {
            grid-template-columns: 1fr;
            gap: 42px;
          }

          .yv-about-image-wrap {
            margin-left: 15px;
          }

          .yv-about-main-image {
            height: 340px;
          }

          .yv-about-image-badge {
            left: -15px;
            bottom: 35px;
          }

          .yv-about-heading {
            font-size: 30px;
            line-height: 1.35;
          }

          .yv-about-description {
            font-size: 15px;
          }

          .yv-about-checklist li {
            font-size: 14px;
          }

          .yv-about-values-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 14px;
          }

          .yv-about-value-card {
            padding: 25px 17px;
          }

          .yv-about-value-card h3 {
            font-size: 17px;
          }

          .yv-about-value-card p {
            font-size: 13px;
          }

          .yv-about-purpose-grid {
            grid-template-columns: 1fr;
          }

          .yv-about-purpose-card {
            padding: 24px 19px;
            gap: 16px;
          }

          .yv-about-purpose-card h3 {
            font-size: 18px;
          }

          .yv-about-purpose-card p {
            font-size: 14px;
          }

          .yv-about-cta {
            padding: 70px 0;
          }

          .yv-about-cta h2 {
            font-size: 30px;
          }

          .yv-about-cta p {
            font-size: 15px;
          }

          .yv-about-btn {
            font-size: 14px;
            padding: 15px 22px;
          }
        }

        @media (max-width: 420px) {
          .yv-about-values-grid {
            grid-template-columns: 1fr;
          }

          .yv-about-hero h1 {
            font-size: 34px;
          }

          .yv-about-purpose-icon {
            width: 46px;
            height: 46px;
            font-size: 18px;
          }

          .yv-about-image-badge strong {
            font-size: 19px;
          }
        }

        /* ACCESSIBILITY */

        @media (prefers-reduced-motion: reduce) {
          .yv-about-page *,
          .yv-about-page *::before,
          .yv-about-page *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }

          .yv-about-reveal {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="yv-about-hero">
        <div className="yv-about-container yv-about-hero-content yv-about-reveal">
          <span className="yv-about-eyebrow">
            Professional Safety Solutions
          </span>

          <h1>
            About <span>Yashvith</span> Invisible Grills
          </h1>

          <p>
            Safety meets elegance. Discover our commitment to modern,
            dependable invisible grill solutions for your home and office.
          </p>

          <div className="yv-about-breadcrumb">
            Home <span>/</span> About Us
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="yv-about-intro">
        <div className="yv-about-container yv-about-intro-grid">

          <div className="yv-about-image-wrap yv-about-reveal">
            <img
              className="yv-about-main-image"
              src="/images/hero3.webp"
              alt="Modern home interior with elegant safety solutions"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1000&q=85";
              }}
            />

            <div className="yv-about-image-badge">
              <strong>Safety + Style</strong>
              <span>Our promise to you</span>
            </div>
          </div>

          <div className="yv-about-reveal">
            <span className="yv-about-section-label">
              Who We Are
            </span>

            <h2 className="yv-about-heading">
              Welcome to <span>Yashvith Invisible Grills</span>
            </h2>

            <p className="yv-about-description">
              Welcome to Yashvith Invisible Grills, where safety meets
              elegance. We specialize in providing top-quality invisible
              grills designed to help protect your loved ones without
              compromising on aesthetics.
            </p>

            <p className="yv-about-description">
              Our invisible grills are crafted with precision and carefully
              selected materials, helping maintain unobstructed views while
              adding an extra layer of security to your home or office.
            </p>

            <p className="yv-about-description">
              With our focus on quality workmanship and modern solutions, we
              aim to deliver installations that blend seamlessly with
              contemporary architectural designs.
            </p>

            <ul className="yv-about-checklist">
              {highlights.map((item, index) => (
                <li key={index}>
                  <FontAwesomeIcon icon={faCheckCircle} />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={whatsappLink(
                "Hello Yashvith Invisible Grills! I would like to know more about your invisible grill services."
              )}
              target="_blank"
              rel="noreferrer"
              className="yv-about-btn"
            >
              Know More <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="yv-about-values">
        <div className="yv-about-container">

          <div className="yv-about-center-heading yv-about-reveal">
            <span className="yv-about-section-label">
              What Makes Us Different
            </span>

            <h2 className="yv-about-heading">
              The Values Behind <span>Our Work</span>
            </h2>

            <p>
              We believe that good safety solutions should combine
              functionality, quality and elegant design.
            </p>
          </div>

          <div className="yv-about-values-grid">
            {values.map((item, index) => (
              <div
                className="yv-about-value-card yv-about-reveal"
                key={index}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="yv-about-value-icon">
                  <FontAwesomeIcon icon={item.icon} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION, VISION AND OBJECTIVES */}
      <section className="yv-about-purpose">
        <div className="yv-about-container">

          <div className="yv-about-center-heading yv-about-reveal">
            <span className="yv-about-section-label">
              Our Purpose
            </span>

            <h2 className="yv-about-heading">
              Our Mission, <span>Vision & Goals</span>
            </h2>

            <p>
              Our objective is to keep improving the way modern spaces are
              protected through thoughtful invisible grill solutions.
            </p>
          </div>

          <div className="yv-about-purpose-grid">
            {objectives.map((item, index) => (
              <div
                className="yv-about-purpose-card yv-about-reveal"
                key={index}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="yv-about-purpose-icon">
                  <FontAwesomeIcon icon={item.icon} />
                </div>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="yv-about-cta">
        <div className="yv-about-container yv-about-reveal">

          <span className="yv-about-eyebrow">
            Let's Make Your Space Safer
          </span>

          <h2>
            Looking for the Right <span>Safety Solution?</span>
          </h2>

          <p>
            Get in touch with Yashvith Invisible Grills to discuss your
            requirements. We are ready to help you find a suitable solution
            for your space.
          </p>

          <div className="yv-about-cta-actions">
            <a href={`tel:${PHONE}`} className="yv-about-btn">
              <FontAwesomeIcon icon={faPhone} />
              Call Now
            </a>

            <a
              href={whatsappLink(
                "Hello Yashvith Invisible Grills! I would like to enquire about your invisible grill services."
              )}
              target="_blank"
              rel="noreferrer"
              className="yv-about-btn yv-about-btn-outline"
            >
              <FontAwesomeIcon icon={faWhatsapp} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
