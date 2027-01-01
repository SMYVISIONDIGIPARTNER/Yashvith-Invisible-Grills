
import React, { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faPaw,
  faBuilding,
  faShieldHalved,
  faGrip,
  faDove,
  faChild,
  faLayerGroup,
  faCheck,
  faPhone,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

const PHONE = "7411127312";
const WHATSAPP = "917411127312";

const whatsappLink = (service) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    `Hello Yashvith Invisible Grills!\n\nI am interested in your ${service} service. Please share more details and pricing.`
  )}`;

const services = [
  {
    title: "Invisible Grill Nets for Balcony",
    category: "INVISIBLE GRILLS",
    icon: faHouse,
    image: "/images/hero3.webp",
    description:
      "Enhance balcony safety with elegant invisible grill systems that help protect your family while maintaining open views and natural light.",
    features: [
      "Customised balcony measurements",
      "Strong stainless-steel cable options",
      "Modern and minimal appearance",
    ],
  },
  {
    title: "Invisible Grills for Cats",
    category: "PET SAFETY",
    icon: faPaw,
    image: "/images/cats.webp",
    description:
      "Create a safer environment for your beloved cats with invisible grill solutions designed for balconies and suitable openings.",
    features: [
      "Pet-conscious safety solutions",
      "Suitable for selected balcony areas",
      "Customised installation",
    ],
  },
  {
    title: "Invisible Grills for Staircases",
    category: "HOME PROTECTION",
    icon: faBuilding,
    image: "/images/staircase.webp",
    description:
      "Improve staircase safety with carefully fitted invisible grill systems that complement your home's interior design.",
    features: [
      "Custom staircase measurements",
      "Neat and elegant fitting",
      "Suitable for different layouts",
    ],
  },
  {
    title: "Invisible Grills for Windows",
    category: "WINDOW SAFETY",
    icon: faShieldHalved,
    image: "/images/windows.webp",
    description:
      "Add an extra layer of protection to your windows with sleek invisible grill installations while preserving outside views.",
    features: [
      "Custom window dimensions",
      "Minimal visual obstruction",
      "Professional installation support",
    ],
  },
  {
    title: "Stainless Steel Invisible Grills",
    category: "PREMIUM SOLUTIONS",
    icon: faGrip,
    image: "/images/stainless-grill.webp",
    description:
      "Choose modern stainless-steel invisible grill systems designed to combine durability, practical protection and a clean finish.",
    features: [
      "Stainless-steel cable options",
      "Modern architectural appearance",
      "Customised installation",
    ],
  },
  {
    title: "Balcony Safety Nets",
    category: "SAFETY NETS",
    icon: faHouse,
    image: "/images/hero3.webp",
    description:
      "Protect balcony spaces with professionally fitted safety nets designed for homes and apartments.",
    features: [
      "Suitable for residential balconies",
      "Custom-sized net installation",
      "Helps improve child and pet safety",
    ],
  },
  {
    title: "Pigeon Safety Nets",
    category: "BIRD PROTECTION",
    icon: faDove,
    image: "/images/hero2.webp",
    description:
      "Help prevent pigeons from entering balconies, windows and other selected spaces with suitable bird protection netting.",
    features: [
      "Balcony and window applications",
      "Custom measurements",
      "Neat and secure fitting",
    ],
  },
  {
    title: "Children Safety Nets",
    category: "FAMILY SAFETY",
    icon: faChild,
    image: "/images/hero1.webp",
    description:
      "Add protective netting to selected open spaces to help create a safer environment for children at home.",
    features: [
      "Balcony and window applications",
      "Customised net sizes",
      "Suitable for residential spaces",
    ],
  },
  {
    title: "Duct Area Safety Nets",
    category: "BUILDING SAFETY",
    icon: faLayerGroup,
    image: "/images/duct.webp",
    description:
      "Improve safety around building duct openings with appropriately measured and professionally installed safety nets.",
    features: [
      "Suitable for selected duct areas",
      "Site-specific measurements",
      "Professional installation support",
    ],
  },
  {
    title: "Bird Spikes",
    category: "BIRD CONTROL",
    icon: faDove,
    image: "/images/bird.webp",
    description:
      "Discourage birds from settling on ledges, parapets and other selected surfaces with suitable bird spike installations.",
    features: [
      "Suitable for ledges and parapets",
      "Site-specific installation",
      "Helps discourage bird landing",
    ],
  },
];

const Services = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(".yv-service-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("yv-service-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="yv-services-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');

        .yv-services-page {
          --yv-navy: #101d35;
          --yv-navy-dark: #091326;
          --yv-gold: #d5a84c;
          --yv-gold-light: #f0d18a;
          --yv-text: #263247;
          --yv-muted: #68758a;

          font-family: "Manrope", sans-serif;
          font-size: 16px;
          color: var(--yv-text);
          background: #fff;
          overflow: hidden;
        }

        .yv-services-page * {
          box-sizing: border-box;
        }

        .yv-services-container {
          width: min(1160px, 92%);
          margin: 0 auto;
        }

        /* REVEAL ANIMATION */

        .yv-service-reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity .7s ease, transform .7s ease;
        }

        .yv-service-reveal.yv-service-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* HERO */

        .yv-services-hero {
          min-height: 430px;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
          background:
            linear-gradient(100deg, rgba(7,17,35,.96), rgba(12,27,49,.84)),
            url("/images/hero2.webp")
            center/cover no-repeat;
        }

        .yv-services-hero::after {
          content: "";
          position: absolute;
          width: 400px;
          height: 400px;
          border: 1px solid rgba(213,168,76,.25);
          border-radius: 50%;
          right: -100px;
          bottom: -240px;
          box-shadow:
            0 0 0 45px rgba(213,168,76,.04),
            0 0 0 90px rgba(213,168,76,.025);
        }

        .yv-services-hero-content {
          position: relative;
          z-index: 2;
          padding: 90px 0;
          color: white;
        }

        .yv-services-eyebrow {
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

        .yv-services-eyebrow::before {
          content: "";
          width: 35px;
          height: 2px;
          background: var(--yv-gold);
        }

        .yv-services-hero h1 {
          font-size: clamp(44px, 6vw, 72px);
          line-height: 1.2;
          font-weight: 800;
          letter-spacing: -2px;
          margin: 0 0 22px;
          max-width: 850px;
        }

        .yv-services-hero h1 span {
          color: var(--yv-gold-light);
        }

        .yv-services-hero p {
          color: rgba(255,255,255,.82);
          font-size: 18px;
          line-height: 1.9;
          max-width: 720px;
          margin: 0;
          font-weight: 500;
        }

        .yv-services-breadcrumb {
          margin-top: 28px;
          color: rgba(255,255,255,.75);
          font-size: 15px;
          font-weight: 600;
        }

        .yv-services-breadcrumb span {
          color: var(--yv-gold-light);
          margin: 0 10px;
        }

        /* INTRO */

        .yv-services-intro {
          padding: 90px 0 35px;
          text-align: center;
        }

        .yv-services-label {
          display: block;
          color: #b88932;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 15px;
        }

        .yv-services-heading {
          color: var(--yv-navy);
          font-size: clamp(32px, 4vw, 46px);
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: -1px;
          margin: 0 0 18px;
        }

        .yv-services-heading span {
          color: #bd913e;
        }

        .yv-services-intro p {
          max-width: 780px;
          margin: 0 auto;
          color: var(--yv-muted);
          font-size: 16px;
          line-height: 1.95;
          font-weight: 500;
        }

        /* SERVICE CARDS */

        .yv-services-list {
          padding: 55px 0 110px;
          background: #f6f8fb;
        }

        .yv-services-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 28px;
        }

        .yv-service-card {
          background: #fff;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #e9edf2;
          display: flex;
          flex-direction: column;
          min-width: 0;
          transition: transform .35s ease, box-shadow .35s ease;
        }

        .yv-service-card:hover {
          transform: translateY(-9px);
          box-shadow: 0 22px 48px rgba(16,29,53,.12);
        }

        .yv-service-image-wrap {
          height: 235px;
          position: relative;
          overflow: hidden;
          background: #e9edf2;
        }

        .yv-service-image {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          transition: transform .65s ease;
        }

        .yv-service-card:hover .yv-service-image {
          transform: scale(1.08);
        }

        .yv-service-image-wrap::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            0deg,
            rgba(9,19,38,.55),
            transparent 65%
          );
          pointer-events: none;
        }

        .yv-service-category {
          position: absolute;
          z-index: 2;
          left: 17px;
          bottom: 17px;
          background: var(--yv-gold);
          color: var(--yv-navy);
          padding: 9px 13px;
          border-radius: 3px;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 1px;
        }

        .yv-service-icon {
          position: absolute;
          z-index: 3;
          right: 17px;
          bottom: -23px;
          width: 52px;
          height: 52px;
          border-radius: 8px;
          background: var(--yv-navy);
          color: var(--yv-gold-light);
          display: grid;
          place-items: center;
          font-size: 21px;
          border: 3px solid white;
          transition: .3s ease;
        }

        .yv-service-card:hover .yv-service-icon {
          background: var(--yv-gold);
          color: var(--yv-navy);
          transform: rotate(8deg);
        }

        .yv-service-content {
          padding: 32px 24px 24px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .yv-service-content h3 {
          color: var(--yv-navy);
          font-size: 20px;
          font-weight: 800;
          line-height: 1.5;
          margin: 0 0 14px;
          min-height: 60px;
        }

        .yv-service-description {
          color: var(--yv-muted);
          font-size: 14px;
          line-height: 1.9;
          font-weight: 500;
          margin: 0 0 20px;
          min-height: 105px;
        }

        /* FEATURES */

        .yv-service-features {
          list-style: none;
          padding: 18px 0 0;
          margin: 0 0 25px;
          border-top: 1px solid #edf0f4;
          display: grid;
          gap: 13px;
        }

        .yv-service-features li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          color: #48566b;
          font-size: 13px;
          line-height: 1.7;
          font-weight: 600;
        }

        .yv-service-features svg {
          color: #bd913e;
          margin-top: 4px;
          flex-shrink: 0;
        }

        /* SERVICE BUTTONS */

        .yv-service-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-top: auto;
        }

        .yv-service-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 14px 9px;
          text-decoration: none;
          border-radius: 5px;
          font-size: 13px;
          font-weight: 800;
          transition: .3s ease;
          white-space: nowrap;
        }

        .yv-service-call {
          background: var(--yv-navy);
          color: white;
        }

        .yv-service-call:hover {
          background: var(--yv-gold);
          color: var(--yv-navy);
        }

        .yv-service-whatsapp {
          background: #eaf7ef;
          color: #16834a;
        }

        .yv-service-whatsapp:hover {
          background: #16834a;
          color: white;
        }

        /* BOTTOM CTA */

        .yv-services-cta {
          padding: 90px 0;
          background:
            linear-gradient(
              100deg,
              rgba(7,17,35,.97),
              rgba(16,36,65,.93)
            ),
            url("/images/hero2.webp")
            center/cover no-repeat;
          text-align: center;
          color: white;
        }

        .yv-services-cta h2 {
          font-size: clamp(32px, 4vw, 46px);
          line-height: 1.3;
          font-weight: 800;
          letter-spacing: -1px;
          margin: 0 0 18px;
        }

        .yv-services-cta h2 span {
          color: var(--yv-gold-light);
        }

        .yv-services-cta p {
          max-width: 720px;
          margin: 0 auto 32px;
          color: rgba(255,255,255,.82);
          font-size: 16px;
          line-height: 1.9;
          font-weight: 500;
        }

        .yv-services-cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          padding: 17px 29px;
          background: var(--yv-gold);
          color: var(--yv-navy);
          border-radius: 5px;
          text-decoration: none;
          font-size: 15px;
          font-weight: 800;
          transition: .3s ease;
        }

        .yv-services-cta-btn:hover {
          background: white;
          transform: translateY(-3px);
        }

        /* TABLET */

        @media (max-width: 1000px) {
          .yv-services-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 22px;
          }

          .yv-service-description {
            min-height: 90px;
          }
        }

        /* MOBILE */

        @media (max-width: 650px) {
          .yv-services-hero {
            min-height: 370px;
          }

          .yv-services-hero-content {
            padding: 75px 0;
          }

          .yv-services-eyebrow {
            font-size: 12px;
            letter-spacing: 1.5px;
          }

          .yv-services-hero h1 {
            font-size: 38px;
            letter-spacing: -1px;
          }

          .yv-services-hero p {
            font-size: 16px;
          }

          .yv-services-breadcrumb {
            font-size: 14px;
          }

          .yv-services-intro {
            padding: 65px 0 25px;
          }

          .yv-services-heading {
            font-size: 30px;
          }

          .yv-services-intro p {
            font-size: 15px;
          }

          .yv-services-list {
            padding: 40px 0 75px;
          }

          .yv-services-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .yv-service-image-wrap {
            height: 245px;
          }

          .yv-service-content {
            padding: 31px 21px 22px;
          }

          .yv-service-content h3 {
            font-size: 20px;
            min-height: auto;
          }

          .yv-service-description {
            font-size: 14px;
            min-height: auto;
          }

          .yv-service-features li {
            font-size: 13px;
          }

          .yv-service-btn {
            font-size: 13px;
            padding: 14px 8px;
          }

          .yv-services-cta {
            padding: 70px 0;
          }

          .yv-services-cta h2 {
            font-size: 30px;
          }

          .yv-services-cta p {
            font-size: 15px;
          }
        }

        @media (max-width: 380px) {
          .yv-services-hero h1 {
            font-size: 34px;
          }

          .yv-service-content {
            padding-left: 17px;
            padding-right: 17px;
          }

          .yv-service-btn {
            font-size: 12px;
            gap: 6px;
          }
        }

        /* ACCESSIBILITY */

        @media (prefers-reduced-motion: reduce) {
          .yv-services-page *,
          .yv-services-page *::before,
          .yv-services-page *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }

          .yv-service-reveal {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      {/* HERO SECTION */}

      <section className="yv-services-hero">
        <div className="yv-services-container yv-services-hero-content yv-service-reveal">
          <span className="yv-services-eyebrow">
            Professional Safety Solutions
          </span>

          <h1>
            Our <span>Services</span>
          </h1>

          <p>
            Explore our range of invisible grills and safety net solutions.
            We combine modern design, quality workmanship and practical
            protection for your home and office.
          </p>

          <div className="yv-services-breadcrumb">
            Home <span>/</span> Services
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="yv-services-intro">
        <div className="yv-services-container yv-service-reveal">
          <span className="yv-services-label">
            What We Offer
          </span>

          <h2 className="yv-services-heading">
            Safety Solutions for <span>Every Space</span>
          </h2>

          <p>
            At Yashvith Invisible Grills, we offer customised invisible
            grill and safety net solutions designed to suit different
            spaces and requirements. Choose a service below and contact
            our team for more information.
          </p>
        </div>
      </section>

      {/* ALL SERVICE CARDS */}

      <section className="yv-services-list">
        <div className="yv-services-container">
          <div className="yv-services-grid">
            {services.map((service, index) => (
              <article
                className="yv-service-card yv-service-reveal"
                key={service.title}
                style={{
                  transitionDelay: `${(index % 3) * 100}ms`,
                }}
              >
                <div className="yv-service-image-wrap">
                  <img
                    className="yv-service-image"
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=85";
                    }}
                  />

                  <span className="yv-service-category">
                    {service.category}
                  </span>

                  <div className="yv-service-icon">
                    <FontAwesomeIcon icon={service.icon} />
                  </div>
                </div>

                <div className="yv-service-content">
                  <h3>{service.title}</h3>

                  <p className="yv-service-description">
                    {service.description}
                  </p>

                  <ul className="yv-service-features">
                    {service.features.map((feature) => (
                      <li key={feature}>
                        <FontAwesomeIcon icon={faCheck} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="yv-service-actions">
                    <a
                      href={`tel:${PHONE}`}
                      className="yv-service-btn yv-service-call"
                    >
                      <FontAwesomeIcon icon={faPhone} />
                      Call Now
                    </a>

                    <a
                      href={whatsappLink(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="yv-service-btn yv-service-whatsapp"
                    >
                      <FontAwesomeIcon icon={faWhatsapp} />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="yv-services-cta">
        <div className="yv-services-container yv-service-reveal">
          <span className="yv-services-eyebrow">
            Yashvith Invisible Grills
          </span>

          <h2>
            Need Help Choosing the <span>Right Service?</span>
          </h2>

          <p>
            Every home and building has different requirements. Contact
            us to discuss your space and find a suitable invisible grill
            or safety net solution.
          </p>

          <a
            href={whatsappLink("I would like to enquire about your services.")}
            target="_blank"
            rel="noopener noreferrer"
            className="yv-services-cta-btn"
          >
            Get a Free Enquiry
            <FontAwesomeIcon icon={faArrowRight} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;
