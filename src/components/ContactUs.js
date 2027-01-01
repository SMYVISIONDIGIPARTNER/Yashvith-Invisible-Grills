
import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faLocationDot,
  faArrowRight,
  faCheckCircle,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

const PHONE = "7411127312";
const WHATSAPP = "917411127312";
const EMAIL = "yashvithinvisiblegrills@gmail.com";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    requirement: "",
  });

  const [formMessage, setFormMessage] = useState("");

  useEffect(() => {
    const elements = document.querySelectorAll(".yv-contact-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("yv-contact-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanPhone = formData.phone.replace(/\D/g, "");

    if (!formData.name.trim()) {
      setFormMessage("Please enter your name.");
      return;
    }

    if (cleanPhone.length < 10 || cleanPhone.length > 13) {
      setFormMessage("Please enter a valid phone number.");
      return;
    }

    const message = `Hello Yashvith Invisible Grills!

Name: ${formData.name.trim()}
Phone: ${formData.phone}
Requirement: ${formData.requirement.trim() || "Not specified"}

I would like to enquire about your services. Please contact me.`;

    window.open(
      whatsappLink(message),
      "_blank",
      "noopener,noreferrer"
    );

    setFormMessage(
      "Your enquiry is ready in WhatsApp. Please press Send to submit it."
    );

    setFormData({
      name: "",
      phone: "",
      requirement: "",
    });
  };

  const contactCards = [
    {
      icon: faPhone,
      title: "Phone Number",
      detail: "+91 7411127312",
      description: "Call us for service enquiries and assistance.",
      link: `tel:+91${PHONE}`,
      action: "Call Now",
    },
    {
      icon: faEnvelope,
      title: "Email Address",
      detail: EMAIL,
      description: "Send us your requirements by email.",
      link: `mailto:${EMAIL}`,
      action: "Send Email",
    },
    {
      icon: faLocationDot,
      title: "Our Location",
      detail: "Mysore, Karnataka",
      description: "Serving customers in Mysore and nearby areas.",
      link: "https://www.google.com/maps/search/?api=1&query=Mysore%2C+Karnataka%2C+India",
      action: "View Map",
    },
  ];

  return (
    <div className="yv-contact-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');

        .yv-contact-page {
          --yv-navy: #101d35;
          --yv-navy-dark: #091326;
          --yv-gold: #d5a84c;
          --yv-gold-light: #f0d18a;
          --yv-text: #263247;
          --yv-muted: #68758a;

          font-family: "Manrope", "Segoe UI", sans-serif;
          background: #fff;
          color: var(--yv-text);
          overflow: hidden;
        }

        .yv-contact-page *,
        .yv-contact-page *::before,
        .yv-contact-page *::after {
          box-sizing: border-box;
        }

        .yv-contact-container {
          width: min(1160px, 92%);
          margin: 0 auto;
        }

        .yv-contact-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity .7s ease, transform .7s ease;
        }

        .yv-contact-reveal.yv-contact-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* HERO */

        .yv-contact-hero {
          min-height: 410px;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
          background:
            linear-gradient(100deg, rgba(7,17,35,.96), rgba(12,27,49,.86)),
            url("/images/hero2.webp")
            center/cover no-repeat;
        }

        .yv-contact-hero::after {
          content: "";
          position: absolute;
          width: 410px;
          height: 410px;
          border: 1px solid rgba(213,168,76,.25);
          border-radius: 50%;
          right: -100px;
          bottom: -245px;
          box-shadow:
            0 0 0 45px rgba(213,168,76,.04),
            0 0 0 90px rgba(213,168,76,.025);
          pointer-events: none;
        }

        .yv-contact-hero-content {
          position: relative;
          z-index: 2;
          padding: 90px 0;
          color: white;
        }

        .yv-contact-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: var(--yv-gold-light);
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 20px;
        }

        .yv-contact-eyebrow::before {
          content: "";
          width: 38px;
          height: 2px;
          background: var(--yv-gold);
        }

        .yv-contact-hero h1 {
          font-size: clamp(44px, 6vw, 70px);
          line-height: 1.15;
          font-weight: 800;
          margin: 0 0 20px;
        }

        .yv-contact-hero h1 span {
          color: var(--yv-gold-light);
        }

        .yv-contact-hero p {
          color: rgba(255,255,255,.82);
          font-size: 17px;
          line-height: 1.9;
          max-width: 700px;
          margin: 0;
        }

        .yv-contact-breadcrumb {
          margin-top: 28px;
          color: rgba(255,255,255,.75);
          font-size: 14px;
          font-weight: 600;
        }

        .yv-contact-breadcrumb span {
          color: var(--yv-gold-light);
          margin: 0 10px;
        }

        /* CONTACT INFORMATION */

        .yv-contact-info-section {
          padding: 90px 0 65px;
          background: #fff;
        }

        .yv-contact-heading {
          text-align: center;
          max-width: 760px;
          margin: 0 auto 48px;
        }

        .yv-contact-label {
          display: block;
          color: #b88932;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          margin-bottom: 15px;
        }

        .yv-contact-heading h2 {
          color: var(--yv-navy);
          font-size: clamp(32px, 4vw, 46px);
          font-weight: 800;
          line-height: 1.25;
          margin: 0 0 17px;
        }

        .yv-contact-heading h2 span {
          color: #bd913e;
        }

        .yv-contact-heading p {
          color: var(--yv-muted);
          font-size: 16px;
          line-height: 1.9;
          margin: 0;
        }

        .yv-contact-cards {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
        }

        .yv-contact-card {
          padding: 38px 25px;
          background: #fff;
          border: 1px solid #e9edf2;
          border-radius: 12px;
          text-align: center;
          transition: .35s ease;
          position: relative;
          overflow: hidden;
        }

        .yv-contact-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          height: 3px;
          width: 0;
          background: var(--yv-gold);
          transition: .35s ease;
        }

        .yv-contact-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 18px 40px rgba(16,29,53,.09);
        }

        .yv-contact-card:hover::before {
          width: 100%;
        }

        .yv-contact-card-icon {
          width: 68px;
          height: 68px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          margin: 0 auto 23px;
          background: #fbf4e6;
          color: #b88932;
          font-size: 26px;
          transition: .3s ease;
        }

        .yv-contact-card:hover .yv-contact-card-icon {
          background: var(--yv-navy);
          color: var(--yv-gold-light);
          transform: translateY(-3px);
        }

        .yv-contact-card h3 {
          color: var(--yv-navy);
          font-size: 21px;
          font-weight: 800;
          margin: 0 0 13px;
        }

        .yv-contact-card strong {
          display: block;
          color: #b88932;
          font-size: 16px;
          font-weight: 800;
          overflow-wrap: anywhere;
          margin-bottom: 12px;
        }

        .yv-contact-card p {
          color: var(--yv-muted);
          font-size: 14px;
          line-height: 1.8;
          min-height: 50px;
          margin: 0 0 20px;
        }

        .yv-contact-card-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: var(--yv-navy);
          font-size: 14px;
          font-weight: 800;
          text-decoration: none;
          transition: .3s ease;
        }

        .yv-contact-card-link:hover {
          color: #b88932;
          gap: 13px;
        }

        /* FORM AND MAP */

        .yv-contact-main {
          padding: 80px 0 100px;
          background: #f5f7fa;
        }

        .yv-contact-main-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          align-items: stretch;
        }

        .yv-contact-form-panel,
        .yv-contact-map-panel {
          background: #fff;
          border: 1px solid #e9edf2;
          border-radius: 12px;
          padding: 42px;
          box-shadow: 0 12px 35px rgba(16,29,53,.045);
        }

        .yv-contact-form-panel h2,
        .yv-contact-map-panel h2 {
          color: var(--yv-navy);
          font-size: 29px;
          font-weight: 800;
          line-height: 1.3;
          margin: 0 0 13px;
        }

        .yv-contact-panel-description {
          color: var(--yv-muted);
          font-size: 15px;
          line-height: 1.9;
          margin: 0 0 28px;
        }

        .yv-contact-form {
          display: grid;
          gap: 20px;
        }

        .yv-contact-field {
          display: grid;
          gap: 9px;
        }

        .yv-contact-field label {
          color: var(--yv-navy);
          font-size: 15px;
          font-weight: 800;
        }

        .yv-contact-field input,
        .yv-contact-field textarea {
          width: 100%;
          border: 1px solid #e0e5ec;
          border-radius: 6px;
          padding: 16px;
          outline: none;
          background: #fafbfd;
          color: var(--yv-text);
          font-family: inherit;
          font-size: 15px;
          transition: .25s ease;
        }

        .yv-contact-field input:focus,
        .yv-contact-field textarea:focus {
          border-color: var(--yv-gold);
          background: #fff;
          box-shadow: 0 0 0 3px rgba(213,168,76,.12);
        }

        .yv-contact-field textarea {
          resize: vertical;
          min-height: 130px;
        }

        .yv-contact-submit {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          border: 0;
          border-radius: 6px;
          padding: 17px 22px;
          background: var(--yv-navy);
          color: #fff;
          font-family: inherit;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
          transition: .3s ease;
        }

        .yv-contact-submit:hover {
          background: var(--yv-gold);
          color: var(--yv-navy);
          transform: translateY(-2px);
        }

        .yv-contact-form-message {
          color: #16834a;
          font-size: 14px;
          line-height: 1.7;
          margin: 0;
        }

        .yv-contact-map-frame {
          width: 100%;
          height: 390px;
          border: 0;
          border-radius: 8px;
          display: block;
          background: #edf0f4;
        }

        .yv-contact-map-caption {
          display: flex;
          align-items: center;
          gap: 11px;
          margin-top: 19px;
          color: var(--yv-navy);
          font-size: 15px;
          font-weight: 800;
        }

        .yv-contact-map-caption svg {
          color: #bd913e;
        }

        .yv-contact-map-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          margin-top: 19px;
          color: #b88932;
          font-size: 14px;
          font-weight: 800;
          text-decoration: none;
        }

        .yv-contact-map-link:hover {
          color: var(--yv-navy);
        }

        /* WHATSAPP CTA */

        .yv-contact-bottom-cta {
          padding: 90px 0;
          background:
            linear-gradient(100deg, rgba(7,17,35,.97), rgba(16,36,65,.93)),
            url("/images/hero2.webp")
            center/cover no-repeat;
          color: #fff;
          text-align: center;
        }

        .yv-contact-bottom-cta h2 {
          font-size: clamp(32px, 4vw, 46px);
          font-weight: 800;
          line-height: 1.3;
          margin: 0 0 17px;
        }

        .yv-contact-bottom-cta h2 span {
          color: var(--yv-gold-light);
        }

        .yv-contact-bottom-cta p {
          color: rgba(255,255,255,.82);
          font-size: 16px;
          line-height: 1.9;
          max-width: 680px;
          margin: 0 auto 30px;
        }

        .yv-contact-whatsapp-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          padding: 17px 28px;
          border-radius: 6px;
          background: var(--yv-gold);
          color: var(--yv-navy);
          text-decoration: none;
          font-size: 15px;
          font-weight: 800;
          transition: .3s ease;
        }

        .yv-contact-whatsapp-btn:hover {
          background: #fff;
          transform: translateY(-3px);
        }

        @media (max-width: 900px) {
          .yv-contact-main-grid {
            grid-template-columns: 1fr;
          }

          .yv-contact-cards {
            gap: 18px;
          }

          .yv-contact-form-panel,
          .yv-contact-map-panel {
            padding: 32px;
          }
        }

        @media (max-width: 650px) {
          .yv-contact-hero {
            min-height: 350px;
          }

          .yv-contact-hero-content {
            padding: 65px 0;
          }

          .yv-contact-eyebrow {
            font-size: 12px;
            letter-spacing: 2px;
          }

          .yv-contact-hero h1 {
            font-size: 43px;
          }

          .yv-contact-hero p {
            font-size: 15px;
          }

          .yv-contact-info-section {
            padding: 65px 0 45px;
          }

          .yv-contact-heading {
            margin-bottom: 35px;
          }

          .yv-contact-heading h2 {
            font-size: 32px;
          }

          .yv-contact-heading p {
            font-size: 15px;
          }

          .yv-contact-cards {
            grid-template-columns: 1fr;
          }

          .yv-contact-card {
            padding: 30px 22px;
          }

          .yv-contact-card h3 {
            font-size: 20px;
          }

          .yv-contact-card p {
            min-height: auto;
            font-size: 14px;
          }

          .yv-contact-main {
            padding: 55px 0 70px;
          }

          .yv-contact-form-panel,
          .yv-contact-map-panel {
            padding: 28px 20px;
          }

          .yv-contact-form-panel h2,
          .yv-contact-map-panel h2 {
            font-size: 25px;
          }

          .yv-contact-panel-description {
            font-size: 14px;
          }

          .yv-contact-field label {
            font-size: 14px;
          }

          .yv-contact-field input,
          .yv-contact-field textarea {
            font-size: 14px;
            padding: 14px;
          }

          .yv-contact-map-frame {
            height: 310px;
          }

          .yv-contact-bottom-cta {
            padding: 65px 0;
          }

          .yv-contact-bottom-cta h2 {
            font-size: 32px;
          }

          .yv-contact-bottom-cta p {
            font-size: 15px;
          }

          .yv-contact-whatsapp-btn {
            padding: 15px 20px;
            font-size: 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .yv-contact-page *,
          .yv-contact-page *::before,
          .yv-contact-page *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }

          .yv-contact-reveal {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="yv-contact-hero">
        <div className="yv-contact-container yv-contact-hero-content yv-contact-reveal">
          <span className="yv-contact-eyebrow">
            We Are Here To Help
          </span>

          <h1>
            Contact <span>Us</span>
          </h1>

          <p>
            Have questions about invisible grills or safety nets?
            Get in touch with Yashvith Invisible Grills. We would be
            happy to understand your requirements.
          </p>

          <div className="yv-contact-breadcrumb">
            Home <span>/</span> Contact Us
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="yv-contact-info-section">
        <div className="yv-contact-container">
          <div className="yv-contact-heading yv-contact-reveal">
            <span className="yv-contact-label">Get In Touch</span>

            <h2>
              Let's Start a <span>Conversation</span>
            </h2>

            <p>
              Contact us through phone, email or visit our location in
              Mysore, Karnataka. We look forward to assisting you.
            </p>
          </div>

          <div className="yv-contact-cards">
            {contactCards.map((card, index) => (
              <div
                className="yv-contact-card yv-contact-reveal"
                key={card.title}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="yv-contact-card-icon">
                  <FontAwesomeIcon icon={card.icon} />
                </div>

                <h3>{card.title}</h3>
                <strong>{card.detail}</strong>
                <p>{card.description}</p>

                <a
                  href={card.link}
                  target={
                    card.title === "Our Location" ? "_blank" : undefined
                  }
                  rel={
                    card.title === "Our Location"
                      ? "noreferrer"
                      : undefined
                  }
                  className="yv-contact-card-link"
                >
                  {card.action}
                  <FontAwesomeIcon icon={faArrowRight} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY FORM AND MAP */}
      <section className="yv-contact-main">
        <div className="yv-contact-container yv-contact-main-grid">
          <div className="yv-contact-form-panel yv-contact-reveal">
            <span className="yv-contact-label">Send An Enquiry</span>

            <h2>Get In Touch With Us</h2>

            <p className="yv-contact-panel-description">
              Fill in your details and tell us what you need. Your enquiry
              will open in WhatsApp so you can review and send it.
            </p>

            <form className="yv-contact-form" onSubmit={handleSubmit}>
              <div className="yv-contact-field">
                <label htmlFor="yv-contact-name">Your Name *</label>

                <input
                  id="yv-contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="yv-contact-field">
                <label htmlFor="yv-contact-phone">Phone Number *</label>

                <input
                  id="yv-contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength={15}
                  required
                />
              </div>

              <div className="yv-contact-field">
                <label htmlFor="yv-contact-requirement">
                  Your Requirement (Optional)
                </label>

                <textarea
                  id="yv-contact-requirement"
                  name="requirement"
                  placeholder="Tell us about your requirement..."
                  value={formData.requirement}
                  onChange={handleChange}
                  rows="4"
                />
              </div>

              <button type="submit" className="yv-contact-submit">
                Send Enquiry
                <FontAwesomeIcon icon={faPaperPlane} />
              </button>

              {formMessage && (
                <p className="yv-contact-form-message" role="status">
                  <FontAwesomeIcon icon={faCheckCircle} /> {formMessage}
                </p>
              )}
            </form>
          </div>

          {/* MYSORE MAP */}
          <div className="yv-contact-map-panel yv-contact-reveal">
            <span className="yv-contact-label">Find Our Location</span>

            <h2>Visit Us in Mysore</h2>

            <p className="yv-contact-panel-description">
              Find Mysore, Karnataka on the map. Contact us to confirm
              the exact meeting or service location.
            </p>

            <iframe
              title="Map showing Mysore, Karnataka"
              className="yv-contact-map-frame"
              src="https://www.google.com/maps?q=Mysore%2C%20Karnataka%2C%20India&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            <div className="yv-contact-map-caption">
              <FontAwesomeIcon icon={faLocationDot} />
              Mysore, Karnataka, India
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Mysore%2C+Karnataka%2C+India"
              target="_blank"
              rel="noreferrer"
              className="yv-contact-map-link"
            >
              Open in Google Maps
              <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </div>
        </div>
      </section>

      {/* WHATSAPP CTA */}
      <section className="yv-contact-bottom-cta">
        <div className="yv-contact-container yv-contact-reveal">
          <span className="yv-contact-eyebrow">
            Yashvith Invisible Grills
          </span>

          <h2>
            Let's Make Your Home <span>Safer</span>
          </h2>

          <p>
            Connect with our team today to discuss invisible grills,
            balcony safety nets and other safety solutions.
          </p>

          <a
            href={whatsappLink(
              "Hello Yashvith Invisible Grills! I would like to enquire about your services."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="yv-contact-whatsapp-btn"
          >
            <FontAwesomeIcon icon={faWhatsapp} />
            Chat With Us on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
