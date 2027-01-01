
import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faArrowRight,
  faShieldHalved,
  faCheckCircle,
  faAward,
  faScrewdriverWrench,
  faIndianRupeeSign,
  faEnvelope,
  faUser,
  faLocationDot,
  faBarsProgress,
  faHouse,
  faChild,
  faPaw,
  faDove,
  faWindowMaximize,
  faStairs,
  faLayerGroup,
  faGrip,
  faChevronDown,
  faCircleCheck,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

const PHONE = "7411127312";
const WHATSAPP = "917411127312";
const EMAIL = "yashvithinvisiblegrills@gmail.com";

const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

const fallbackImages = {
  hero1: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800&q=85",
  hero2: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1800&q=85",
  hero3: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1800&q=85",
  balcony: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=85",
  cats: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=900&q=85",
  staircase: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=900&q=85",
  windows: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900&q=85",
  stainless: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=85",
  installation: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=85",
  experience: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=85",
  free: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=85",
  warranty: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=85",
  price: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=85",
};

const imageSources = {
  hero1: "/images/hero1.webp",
  hero2: "/images/hero2.webp",
  hero3: "/images/hero3.webp",
  balcony: "/images/hero3.webp",
  cats: "/images/cats.webp",
  staircase: "/images/staircase.webp",
  windows: "/images/windows.webp",
  stainless: "/images/stainless-grill.webp",
  installation: "/images/installation.webp",
  experience: "/images/hero3.webp",
  free: "/images/install.webp",
  warranty: "/images/warranty.webp",
  price: "/images/aff.webp",
  pigeon: "/images/hero2.webp",
  child: "/images/hero1.webp",
  duct: "/images/duct.webp",
  bird: "/images/bird.webp",
};

const ImageWithFallback = ({ imageKey, alt, className = "" }) => {
  const [src, setSrc] = useState(
    imageSources[imageKey] || fallbackImages[imageKey] || fallbackImages.balcony
  );

  const [fallbackUsed, setFallbackUsed] = useState(false);

  useEffect(() => {
    setSrc(
      imageSources[imageKey] || fallbackImages[imageKey] || fallbackImages.balcony
    );
    setFallbackUsed(false);
  }, [imageKey]);

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={imageKey?.startsWith("hero") ? "eager" : "lazy"}
      onError={() => {
        if (!fallbackUsed) {
          setFallbackUsed(true);
          setSrc(fallbackImages[imageKey] || fallbackImages.balcony);
        }
      }}
    />
  );
};

// SERVICES

const services = [
  {
    title: "Invisible Grill Nets for Balcony",
    image: "balcony",
    icon: faHouse,
    description:
      "Modern invisible grill solutions for balconies that provide added protection while preserving your beautiful outside view.",
    points: [
      "Minimal visual obstruction",
      "Strong stainless steel cables",
      "Modern and elegant appearance",
    ],
  },
  {
    title: "Invisible Grills for Cats",
    image: "cats",
    icon: faPaw,
    description:
      "Help protect your curious cats with invisible grill solutions for balconies and windows while maintaining visibility.",
    points: [
      "Pet-friendly protection solution",
      "Suitable for balconies and windows",
      "Maintains visibility and ventilation",
    ],
  },
  {
    title: "Invisible Grills for Staircases",
    image: "staircase",
    icon: faStairs,
    description:
      "Add an extra layer of protection to staircase openings with modern invisible grills and professional installation.",
    points: [
      "Suitable for staircase areas",
      "Clean and minimal appearance",
      "Customised installation",
    ],
  },
  {
    title: "Invisible Grills for Windows",
    image: "windows",
    icon: faWindowMaximize,
    description:
      "Improve window safety with invisible grill systems designed to maintain an open view and modern appearance.",
    points: [
      "Modern window protection",
      "Open-view design",
      "Suitable for different window sizes",
    ],
  },
  {
    title: "Stainless Steel Invisible Grills",
    image: "stainless",
    icon: faGrip,
    description:
      "Choose stylish stainless steel invisible grills for your home or apartment with a neat and contemporary finish.",
    points: [
      "Stainless steel grill solution",
      "Contemporary appearance",
      "Customised installation options",
    ],
  },
  {
    title: "Balcony Safety Nets",
    image: "balcony",
    icon: faShieldHalved,
    description:
      "Create a safer balcony environment for children, pets and family members with suitable protective netting.",
    points: [
      "Suitable for residential balconies",
      "Helps prevent accidental falls",
      "Customised according to balcony size",
    ],
  },
  {
    title: "Pigeon Safety Nets",
    image: "pigeon",
    icon: faDove,
    description:
      "Keep pigeons away from balconies, windows and duct areas with properly installed bird protection nets.",
    points: [
      "Helps prevent pigeon entry",
      "Suitable for balconies and ducts",
      "Neat and practical installation",
    ],
  },
  {
    title: "Children Safety Nets",
    image: "child",
    icon: faChild,
    description:
      "Add protection to balconies and open spaces to create a safer environment for children at home.",
    points: [
      "Suitable for homes and apartments",
      "Customised net installation",
      "Designed with family safety in mind",
    ],
  },
  {
    title: "Duct Area Safety Nets",
    image: "duct",
    icon: faLayerGroup,
    description:
      "Secure open duct areas with customised safety net solutions suitable for residential and commercial buildings.",
    points: [
      "Suitable for building duct areas",
      "Customised measurements",
      "Professional installation",
    ],
  },
  {
    title: "Bird Spikes",
    image: "bird",
    icon: faDove,
    description:
      "Discourage birds from sitting and nesting on ledges, window sills and suitable building surfaces.",
    points: [
      "Suitable for ledges and parapets",
      "Helps discourage bird landing",
      "Neat and practical installation",
    ],
  },
];

// WHY CHOOSE US

const benefits = [
  {
    title: "Free Installation",
    description:
      "Get installation support with attention to quality and a neat finish. Contact us to confirm the applicable offer and service details.",
    icon: faScrewdriverWrench,
  },
  {
    title: "Quality Warranty Assured",
    description:
      "We focus on quality materials and reliable workmanship. Warranty coverage depends on the selected product and installation.",
    icon: faShieldHalved,
  },
  {
    title: "Affordable Prices",
    description:
      "Get suitable safety and invisible grill solutions at competitive prices based on your space and requirements.",
    icon: faIndianRupeeSign,
  },
];

// HERO SLIDES

const slides = [
  {
    image: "hero1",
    subtitle: "SAFETY WITH ELEGANCE",
    title: "Invisible Grills for Modern Living",
    description:
      "Protect your loved ones with premium invisible grill solutions without compromising your beautiful views.",
  },
  {
    image: "hero2",
    subtitle: "SMART HOME PROTECTION",
    title: "Complete Safety Net Solutions",
    description:
      "Modern, durable and elegant safety solutions for balconies, windows, terraces and buildings.",
  },
  {
    image: "hero3",
    subtitle: "QUALITY YOU CAN TRUST",
    title: "Your Family's Safety Comes First",
    description:
      "Discover reliable safety net and invisible grill systems for modern homes and buildings.",
  },
];

// FAQS

const faqs = [
  {
    question:
      "What are invisible grills, and how do they improve home safety?",
    answer:
      "Invisible grills are safety systems made using high-tensile stainless steel cables. They provide protection for balconies, windows and open spaces while maintaining outside views, ventilation and natural sunlight.",
  },
  {
    question: "Are invisible grills suitable for balconies and windows?",
    answer:
      "Yes, invisible grills are suitable for balconies and windows in apartments, villas and independent houses. They provide an additional safety barrier for children and pets without affecting the appearance of your home.",
  },
  {
    question: "Are stainless steel invisible grills strong and durable?",
    answer:
      "Yes, stainless steel invisible grills are designed for strength and durability. They are resistant to rust and changing weather conditions, making them a suitable long-term safety solution for residential and commercial properties.",
  },
  {
    question:
      "Can invisible grills protect children and pets from accidental falls?",
    answer:
      "Yes, invisible grills provide an additional protective barrier for children and pets. They help reduce the risk of accidental falls from balconies, windows and staircases while keeping spaces open and visually appealing.",
  },
  {
    question:
      "Do you provide invisible grill installation services in Mysore and Bangalore?",
    answer:
      "Yes, Yashvith Invisible Grills provides professional invisible grill installation services in Mysore and Bangalore. We offer customised solutions for balconies, windows, staircases and pet safety using quality materials and proper installation methods.",
  },
];

// MARQUEE ITEMS

const marqueeItems = [
  "Invisible Grills",
  "Balcony Safety Nets",
  "Pigeon Safety Nets",
  "Children Safety Nets",
  "Duct Area Safety Nets",
  "Bird Spikes",
  "Staircase Safety Nets",
  "Window Safety Nets",
  "Cat Safety Grills",
];

const Home = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    requirement: "",
  });

  const [formMessage, setFormMessage] = useState("");
  const homeRef = useRef(null);

  // HERO AUTOPLAY

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((previous) => (previous + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // SCROLL REVEAL

  useEffect(() => {
    const elements = homeRef.current?.querySelectorAll(".yv-reveal");

    if (!elements) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("yv-home-show")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("yv-home-show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  // FORM HANDLING

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormMessage("");
  };

  const handleEnquirySubmit = (event) => {
    event.preventDefault();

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

Name: ${formData.name}
Phone: ${formData.phone}
Requirement: ${formData.requirement || "Not specified"}

I would like to enquire about your services.`;

    window.open(
      whatsappLink(message),
      "_blank",
      "noopener,noreferrer"
    );

    setFormMessage("Your WhatsApp enquiry is ready to send!");
  };

  return (
    <main className="yv-home" ref={homeRef}>

      {/* HERO */}

      <section className="yv-hero">
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            className={`yv-hero-slide ${
              activeSlide === index ? "active" : ""
            }`}
          >
            <ImageWithFallback
              imageKey={slide.image}
              alt={slide.title}
              className="yv-hero-image"
            />

            <div className="yv-hero-overlay" />

            <div className="yv-hero-content">
              <span className="yv-hero-subtitle">
                {slide.subtitle}
              </span>

              <h1>{slide.title}</h1>

              <p>{slide.description}</p>

              <div className="yv-hero-buttons">
                <a href="/services" className="yv-btn yv-btn-gold">
                  Explore Services
                  <FontAwesomeIcon icon={faArrowRight} />
                </a>

                <a href={`tel:${PHONE}`} className="yv-btn yv-btn-outline">
                  <FontAwesomeIcon icon={faPhone} />
                  Call Now
                </a>
              </div>
            </div>
          </div>
        ))}

        <div className="yv-hero-indicators">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              className={activeSlide === index ? "active" : ""}
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="yv-hero-bottom">
          <span>
            <FontAwesomeIcon icon={faShieldHalved} />
            Complete Safety Solutions
          </span>

          <span>Mysore &amp; Bangalore</span>
        </div>
      </section>

      {/* SAFETY NET MARQUEE */}

      <section className="yv-marquee-section">
        <div className="yv-marquee-label">
          OUR SPECIALISED SAFETY SOLUTIONS
        </div>

        <div className="yv-marquee">
          <div className="yv-marquee-track">
            {[0, 1].map((copy) => (
              <div
                className="yv-marquee-group"
                key={copy}
                aria-hidden={copy === 1}
              >
                {marqueeItems.map((item) => (
                  <span className="yv-marquee-item" key={item}>
                    <FontAwesomeIcon icon={faShieldHalved} />
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}

      <section className="yv-section yv-about">
        <div className="yv-container yv-about-grid">

          <div className="yv-about-image yv-reveal">
            <ImageWithFallback
              imageKey="experience"
              alt="Modern residential home"
            />

            <div className="yv-about-image-label">
              <FontAwesomeIcon icon={faAward} />
              <div>
                <strong>12 Years</strong>
                <span>Experience</span>
              </div>
            </div>
          </div>

          <div className="yv-about-content yv-reveal">
            <span className="yv-section-label">
              ABOUT OUR COMPANY
            </span>

            <h2>
              PROFESSIONAL
              <br />
              <span>Yashvith Invisible Grills</span>
            </h2>

            <p>
              Welcome to Yashvith Invisible Grills, where safety meets
              elegance. We specialize in providing top-quality invisible
              grills and safety net solutions designed to protect your
              loved ones without compromising on aesthetics.
            </p>

            <p>
              Our solutions are designed with quality materials and
              careful installation, providing protection for homes,
              apartments, buildings and commercial spaces.
            </p>

            <ul className="yv-about-list">
              {[
                "Dedicated to providing high-quality safety solutions.",
                "Wide range of invisible grills and safety nets.",
                "Committed to excellence and customer satisfaction.",
                "Solutions for residential and commercial properties.",
                "Focused on reliable products and professional installation.",
              ].map((item) => (
                <li key={item}>
                  <FontAwesomeIcon icon={faCheckCircle} />
                  {item}
                </li>
              ))}
            </ul>

            <a href="/about" className="yv-text-link">
              Discover More
              <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </div>
        </div>
      </section>

      {/* SUPPORT */}

      <section className="yv-support">
        <div className="yv-container yv-support-inner">

          <div className="yv-support-image">
            <ImageWithFallback
              imageKey="experience"
              alt="Home interior"
            />
          </div>

          <div className="yv-support-content">
            <span>NEED PROFESSIONAL ASSISTANCE?</span>
            <h2>Need Help With Safety Solutions?</h2>
            <p>
              Our team is ready to help you with your requirements.
            </p>
          </div>

          <a href={`tel:${PHONE}`} className="yv-support-call">
            <FontAwesomeIcon icon={faPhone} />
            <span>
              <small>Call Us!</small>
              +91 {PHONE}
            </span>
          </a>
        </div>
      </section>

      {/* SERVICES */}

      <section className="yv-section yv-services" id="services">
        <div className="yv-container">

          <div className="yv-section-heading yv-reveal">
            <span className="yv-section-label">
              WHAT WE OFFER
            </span>

            <h2>Our Services</h2>

            <p>
              Explore our range of invisible grills and safety net
              solutions for homes, apartments and buildings.
            </p>
          </div>

          <div className="yv-service-count yv-reveal">
            <FontAwesomeIcon icon={faShieldHalved} />
            <span>Complete Safety &amp; Protection Solutions</span>
          </div>

          <div className="yv-services-grid">
            {services.map((service) => (
              <article
                className="yv-service-card yv-reveal"
                key={service.title}
              >
                <div className="yv-service-image">
                  <ImageWithFallback
                    imageKey={service.image}
                    alt={service.title}
                  />

                  <div className="yv-service-image-overlay" />

                  <span className="yv-service-image-icon">
                    <FontAwesomeIcon icon={service.icon} />
                  </span>
                </div>

                <div className="yv-service-content">
                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <ul>
                    {service.points.map((point) => (
                      <li key={point}>
                        <FontAwesomeIcon icon={faCheckCircle} />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="yv-service-actions">
                    <a
                      href={`tel:${PHONE}`}
                      className="yv-service-call"
                      aria-label={`Call about ${service.title}`}
                    >
                      <FontAwesomeIcon icon={faPhone} />
                      Call Now
                    </a>

                    <a
                      href={whatsappLink(
                        `Hello Yashvith Invisible Grills! I am interested in ${service.title}. Please share more details.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="yv-service-whatsapp"
                      aria-label={`WhatsApp about ${service.title}`}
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

      {/* EXPERIENCE */}

      <section className="yv-experience">
        <div className="yv-experience-image">
          <ImageWithFallback
            imageKey="experience"
            alt="Modern architectural home"
          />
        </div>

        <div className="yv-experience-overlay" />

        <div className="yv-container yv-experience-content yv-reveal">
          <div className="yv-experience-icon">
            <FontAwesomeIcon icon={faAward} />
          </div>

          <span>OUR JOURNEY</span>

          <h2>12 Years of Experience</h2>

          <p>
            Dedicated to providing quality invisible grill and safety
            net solutions with attention to safety, design and customer
            requirements.
          </p>

          <a href="/contact" className="yv-btn yv-btn-gold">
            Contact Our Team
            <FontAwesomeIcon icon={faArrowRight} />
          </a>
        </div>
      </section>

      {/* WHY CHOOSE US */}

      <section className="yv-section yv-benefits">
        <div className="yv-container">

          <div className="yv-section-heading yv-reveal">
            <span className="yv-section-label">
              WHY CHOOSE US
            </span>

            <h2>What We're Offering</h2>

            <p>
              Quality-focused solutions for your home and workplace.
            </p>
          </div>

          <div className="yv-benefits-grid">
            {benefits.map((benefit, index) => (
              <div
                className="yv-benefit-card yv-reveal"
                key={benefit.title}
              >
                <div className="yv-benefit-icon">
                  <FontAwesomeIcon icon={benefit.icon} />
                </div>

                <div className="yv-benefit-number">
                  0{index + 1}
                </div>

                <div className="yv-benefit-content">
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>

                <div className="yv-benefit-bottom">
                  <FontAwesomeIcon icon={faCircleCheck} />
                  Quality You Can Trust
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}

      <section className="yv-section yv-faq" id="faqs">
        <div className="yv-container yv-faq-grid">

          <div className="yv-faq-intro yv-reveal">
            <span className="yv-section-label">
              FREQUENTLY ASKED QUESTIONS
            </span>

            <h2>
              Everything You Need to Know About
              <span> Invisible Grills</span>
            </h2>

            <p>
              Have questions about invisible grills and safety nets?
              Find answers to common questions about our products,
              installation and safety solutions.
            </p>

            <div className="yv-faq-contact">
              <div className="yv-faq-contact-icon">
                <FontAwesomeIcon icon={faPhone} />
              </div>

              <div>
                <strong>Still have questions?</strong>
                <a href={`tel:${PHONE}`}>
                  Call us: +91 {PHONE}
                </a>
              </div>
            </div>
          </div>

          <div className="yv-faq-list yv-reveal">
            {faqs.map((faq, index) => (
              <div
                className={`yv-faq-item ${
                  openFaq === index ? "yv-faq-active" : ""
                }`}
                key={faq.question}
              >
                <button
                  type="button"
                  className="yv-faq-question"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  aria-expanded={openFaq === index}
                >
                  <span className="yv-faq-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span>{faq.question}</span>

                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className="yv-faq-chevron"
                  />
                </button>

                {openFaq === index && (
                  <div className="yv-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY FORM */}

      <section className="yv-section yv-enquiry" id="enquiry">
        <div className="yv-container yv-enquiry-grid">

          <div className="yv-enquiry-info yv-reveal">
            <span className="yv-section-label">
              GET IN TOUCH
            </span>

            <h2>Request a Free Consultation</h2>

            <p>
              Looking for invisible grills or safety nets? Share your
              details and our team will get in touch to discuss your
              requirements.
            </p>

            <div className="yv-enquiry-detail">
              <span className="yv-enquiry-detail-icon">
                <FontAwesomeIcon icon={faPhone} />
              </span>
              <div>
                <small>Call Us</small>
                <a href={`tel:${PHONE}`}>+91 {PHONE}</a>
              </div>
            </div>

            <div className="yv-enquiry-detail">
              <span className="yv-enquiry-detail-icon">
                <FontAwesomeIcon icon={faEnvelope} />
              </span>
              <div>
                <small>Email Us</small>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </div>
            </div>

            <div className="yv-enquiry-detail">
              <span className="yv-enquiry-detail-icon">
                <FontAwesomeIcon icon={faLocationDot} />
              </span>
              <div>
                <small>Our Locations</small>
                <strong>Mysore &amp; Bangalore, Karnataka</strong>
              </div>
            </div>
          </div>

          <form
            className="yv-enquiry-form yv-reveal"
            onSubmit={handleEnquirySubmit}
          >
            <h3>Send Your Enquiry</h3>

            <p>
              Fill in your details and connect with us on WhatsApp.
            </p>

            <label htmlFor="yv-name">Your Name</label>

            <div className="yv-input-wrap">
              <FontAwesomeIcon icon={faUser} />

              <input
                id="yv-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleFormChange}
                required
                maxLength={80}
              />
            </div>

            <label htmlFor="yv-phone">Phone Number</label>

            <div className="yv-input-wrap">
              <FontAwesomeIcon icon={faPhone} />

              <input
                id="yv-phone"
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleFormChange}
                required
                maxLength={15}
              />
            </div>

            <label htmlFor="yv-requirement">
              Your Requirement <span>(Optional)</span>
            </label>

            <div className="yv-input-wrap yv-textarea-wrap">
              <FontAwesomeIcon icon={faBarsProgress} />

              <textarea
                id="yv-requirement"
                name="requirement"
                placeholder="Tell us about your requirement..."
                rows="4"
                value={formData.requirement}
                onChange={handleFormChange}
                maxLength={1000}
              />
            </div>

            {formMessage && (
              <p className="yv-form-message" role="status">
                {formMessage}
              </p>
            )}

            <button type="submit" className="yv-submit-btn">
              Send Enquiry on WhatsApp
              <FontAwesomeIcon icon={faWhatsapp} />
            </button>

            <small className="yv-form-note">
              Your enquiry will open in WhatsApp for you to send.
            </small>
          </form>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="yv-final-cta">
        <div className="yv-container yv-final-cta-inner yv-reveal">
          <div>
            <span>YOUR SAFETY IS OUR PRIORITY</span>

            <h2>Make Your Home Safer Today</h2>

            <p>
              Contact Yashvith Invisible Grills for invisible grills
              and safety net requirements in Mysore and Bangalore.
            </p>
          </div>

          <div className="yv-final-cta-buttons">
            <a href={`tel:${PHONE}`} className="yv-btn yv-btn-light">
              <FontAwesomeIcon icon={faPhone} />
              Call Now
            </a>

            <a
              href={whatsappLink(
                "Hello Yashvith Invisible Grills! I would like to enquire about your services."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="yv-btn yv-btn-whatsapp"
            >
              <FontAwesomeIcon icon={faWhatsapp} />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* COMPLETE PAGE STYLES */}

      <style>{`

        .yv-home {
          width: 100%;
          overflow: hidden;
          color: #111111;
          font-family: inherit;
          --yv-gold: #e8a52b;
          --yv-navy: #081526;
          --yv-muted: #303944;
        }

        .yv-home *,
        .yv-home *::before,
        .yv-home *::after {
          box-sizing: border-box;
        }

        .yv-container {
          width: 88%;
          max-width: 1400px;
          margin: 0 auto;
        }

        /* HERO */

        .yv-hero {
          position: relative;
          height: min(690px, 82vh);
          min-height: 540px;
          background: #081526;
          overflow: hidden;
        }

        .yv-hero-slide {
          position: absolute;
          inset: 0;
          opacity: 0;
          visibility: hidden;
          transition: opacity 1s ease, visibility 1s ease;
        }

        .yv-hero-slide.active {
          opacity: 1;
          visibility: visible;
          z-index: 1;
        }

        .yv-hero-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          position: absolute;
          inset: 0;
          transform: scale(1.06);
          transition: transform 7s ease;
        }

        .yv-hero-slide.active .yv-hero-image {
          transform: scale(1);
        }

        .yv-hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(4,15,29,.93),
            rgba(4,15,29,.73) 48%,
            rgba(4,15,29,.18)
          );
        }

        .yv-hero-content {
          position: absolute;
          z-index: 2;
          top: 50%;
          left: 8%;
          transform: translateY(-45%);
          max-width: 690px;
          color: #fff;
          opacity: 0;
          transition: opacity .9s ease .2s,
            transform .9s ease .2s;
        }

        .yv-hero-slide.active .yv-hero-content {
          opacity: 1;
          transform: translateY(-50%);
        }

        .yv-hero-subtitle,
        .yv-section-label {
          display: inline-block;
          color: #c18418;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 17px;
        }

        .yv-hero-subtitle {
          color: var(--yv-gold);
        }

        .yv-hero-content h1 {
          font-size: clamp(40px, 5.2vw, 68px);
          line-height: 1.12;
          margin: 0 0 22px;
          font-weight: 800;
        }

        .yv-hero-content p {
          max-width: 570px;
          color: #fff;
          line-height: 1.9;
          font-size: 17px;
          margin-bottom: 32px;
        }

        .yv-hero-buttons,
        .yv-final-cta-buttons {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .yv-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 11px;
          padding: 16px 25px;
          min-height: 52px;
          text-decoration: none;
          font-size: 15px;
          font-weight: 800;
          border-radius: 5px;
          transition: .3s ease;
        }

        .yv-btn:hover {
          transform: translateY(-4px);
        }

        .yv-btn-gold {
          background: var(--yv-gold);
          color: #081526;
          box-shadow: 0 8px 25px rgba(232,165,43,.2);
        }

        .yv-btn-gold:hover {
          background: #fff;
        }

        .yv-btn-outline {
          border: 1px solid rgba(255,255,255,.7);
          color: #fff;
        }

        .yv-btn-outline:hover {
          background: #fff;
          color: #081526;
        }

        .yv-hero-indicators {
          position: absolute;
          z-index: 3;
          bottom: 75px;
          left: 8%;
          display: flex;
          gap: 10px;
        }

        .yv-hero-indicators button {
          width: 30px;
          height: 5px;
          border: none;
          border-radius: 5px;
          padding: 0;
          background: rgba(255,255,255,.45);
          cursor: pointer;
          transition: width .3s ease, background .3s ease;
        }

        .yv-hero-indicators button.active {
          width: 55px;
          background: var(--yv-gold);
        }

        .yv-hero-bottom {
          position: absolute;
          z-index: 3;
          bottom: 0;
          left: 0;
          width: 100%;
          padding: 17px 8%;
          display: flex;
          justify-content: space-between;
          gap: 15px;
          color: #fff;
          background: rgba(5,16,30,.85);
          font-size: 14px;
        }

        .yv-hero-bottom span:first-child {
          display: flex;
          gap: 10px;
          align-items: center;
        }

        .yv-hero-bottom svg {
          color: var(--yv-gold);
        }

        /* MARQUEE */

        .yv-marquee-section {
          padding: 23px 0 26px;
          background: #fff;
          border-bottom: 1px solid #e8ebef;
          overflow: hidden;
        }

        .yv-marquee-label {
          text-align: center;
          color: #111;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 2px;
          margin-bottom: 17px;
        }

        .yv-marquee {
          overflow: hidden;
          width: 100%;
        }

        .yv-marquee-track {
          display: flex;
          width: max-content;
          animation: yvMarquee 38s linear infinite;
        }

        .yv-marquee:hover .yv-marquee-track {
          animation-play-state: paused;
        }

        .yv-marquee-group {
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }

        .yv-marquee-item {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 0 30px;
          white-space: nowrap;
          font-size: 16px;
          font-weight: 800;
          color: #111;
        }

        .yv-marquee-item svg {
          color: #c18418;
          font-size: 18px;
        }

        @keyframes yvMarquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        /* COMMON SECTIONS */

        .yv-section {
          padding: 100px 0;
        }

        .yv-about-grid {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 75px;
          align-items: center;
        }

        .yv-about-image {
          position: relative;
          min-height: 470px;
        }

        .yv-about-image img {
          width: 100%;
          height: 470px;
          object-fit: cover;
          border-radius: 7px;
          box-shadow: 0 20px 45px rgba(8,21,38,.12);
        }

        .yv-about-image-label {
          position: absolute;
          right: -20px;
          bottom: 28px;
          display: flex;
          align-items: center;
          gap: 15px;
          background: var(--yv-navy);
          color: #fff;
          padding: 20px 25px;
          border-left: 4px solid var(--yv-gold);
        }

        .yv-about-image-label svg {
          color: var(--yv-gold);
          font-size: 27px;
        }

        .yv-about-image-label strong,
        .yv-about-image-label span {
          display: block;
        }

        .yv-about-image-label strong {
          font-size: 23px;
        }

        .yv-about-image-label span {
          font-size: 14px;
          color: #fff;
          margin-top: 3px;
        }

        .yv-about-content h2 {
          color: #111;
          font-size: clamp(32px, 3.4vw, 45px);
          line-height: 1.25;
          margin: 0 0 23px;
          font-weight: 900;
        }

        .yv-about-content h2 span {
          color: #a56b09;
        }

        .yv-about-content > p {
          color: #202020;
          font-size: 16px;
          line-height: 1.9;
          margin-bottom: 15px;
        }

        .yv-about-list {
          list-style: none;
          padding: 0;
          margin: 25px 0;
        }

        .yv-about-list li {
          display: flex;
          gap: 11px;
          align-items: flex-start;
          color: #151515;
          font-size: 15px;
          line-height: 1.7;
          margin-bottom: 13px;
          transition: transform .3s ease;
        }

        .yv-about-list li:hover {
          transform: translateX(6px);
        }

        .yv-about-list svg {
          color: #b47b13;
          margin-top: 4px;
          flex-shrink: 0;
        }

        .yv-text-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #9b650a;
          font-size: 16px;
          font-weight: 900;
          text-decoration: none;
          transition: gap .3s ease;
        }

        .yv-text-link:hover {
          gap: 16px;
        }

        /* SUPPORT */

        .yv-support {
          background: var(--yv-gold);
          position: relative;
          overflow: hidden;
        }

        .yv-support-inner {
          min-height: 160px;
          display: flex;
          align-items: center;
          gap: 30px;
          padding: 25px 0;
        }

        .yv-support-image {
          width: 100px;
          height: 100px;
          flex-shrink: 0;
          border-radius: 50%;
          overflow: hidden;
          border: 4px solid rgba(255,255,255,.7);
        }

        .yv-support-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .yv-support-content {
          flex: 1;
        }

        .yv-support-content > span {
          font-size: 13px;
          letter-spacing: 2px;
          font-weight: 900;
          color: #251b09;
        }

        .yv-support-content h2 {
          margin: 8px 0;
          font-size: clamp(23px, 2.5vw, 31px);
          color: #081526;
        }

        .yv-support-content p {
          font-size: 15px;
          margin: 0;
          color: #251b09;
        }

        .yv-support-call {
          display: flex;
          align-items: center;
          gap: 13px;
          text-decoration: none;
          color: #fff;
          background: var(--yv-navy);
          padding: 17px 23px;
          border-radius: 5px;
          transition: .3s ease;
        }

        .yv-support-call:hover {
          transform: translateY(-4px);
          background: #172e49;
        }

        .yv-support-call svg {
          font-size: 23px;
          color: var(--yv-gold);
        }

        .yv-support-call small,
        .yv-support-call span {
          display: block;
        }

        .yv-support-call small {
          color: #fff;
          font-size: 12px;
          margin-bottom: 4px;
        }

        .yv-support-call span {
          font-size: 15px;
          font-weight: 900;
        }

        /* SERVICES */

        .yv-services {
          background: #f5f7fa;
        }

        .yv-section-heading {
          max-width: 720px;
          margin: 0 auto 45px;
          text-align: center;
        }

        .yv-section-heading h2 {
          color: #111;
          font-size: clamp(33px, 3.4vw, 46px);
          font-weight: 900;
          margin: 0 0 15px;
        }

        .yv-section-heading p {
          color: #292929;
          font-size: 16px;
          line-height: 1.8;
          margin: 0;
        }

        .yv-service-count {
          max-width: 440px;
          margin: 0 auto 35px;
          padding: 15px 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          border-radius: 50px;
          background: #fff;
          color: #111;
          box-shadow: 0 5px 20px rgba(20,38,60,.06);
          font-size: 15px;
          font-weight: 800;
        }

        .yv-service-count svg {
          color: #bd851d;
          font-size: 19px;
        }

        .yv-services-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 26px;
        }

        .yv-service-card {
          background: #fff;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 8px 30px rgba(20,38,60,.06);
          transition: transform .4s ease, box-shadow .4s ease;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .yv-service-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 22px 45px rgba(20,38,60,.14);
        }

        .yv-service-image {
          height: 210px;
          position: relative;
          overflow: hidden;
        }

        .yv-service-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .8s ease;
        }

        .yv-service-card:hover .yv-service-image img {
          transform: scale(1.08);
        }

        .yv-service-image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            0deg,
            rgba(8,21,38,.5),
            transparent 65%
          );
        }

        .yv-service-image-icon {
          position: absolute;
          right: 17px;
          bottom: 17px;
          width: 45px;
          height: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--yv-navy);
          background: var(--yv-gold);
          border-radius: 50%;
        }

        .yv-service-content {
          padding: 24px 21px 21px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .yv-service-content h3 {
          font-size: 19px;
          line-height: 1.45;
          color: #111;
          margin: 0 0 12px;
          min-height: 48px;
          font-weight: 900;
        }

        .yv-service-content > p {
          color: #292929;
          font-size: 15px;
          line-height: 1.8;
          margin: 0 0 17px;
        }

        .yv-service-content ul {
          list-style: none;
          padding: 0;
          margin: 0 0 20px;
        }

        .yv-service-content li {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          color: #222;
          font-size: 14px;
          margin-bottom: 10px;
          line-height: 1.6;
        }

        .yv-service-content li svg {
          color: #b47b13;
          margin-top: 3px;
          flex-shrink: 0;
        }

        .yv-service-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 9px;
          margin-top: auto;
          padding-top: 17px;
          border-top: 1px solid #edf0f4;
        }

        .yv-service-actions a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 13px 7px;
          border-radius: 5px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 900;
          transition: .3s ease;
        }

        .yv-service-actions a:hover {
          transform: translateY(-3px);
        }

        .yv-service-call {
          background: var(--yv-navy);
          color: #fff;
        }

        .yv-service-call:hover {
          background: #1b3655;
        }

        .yv-service-whatsapp {
          background: #e9f9ef;
          color: #168d4b;
        }

        .yv-service-whatsapp:hover {
          background: #20bd65;
          color: #fff;
        }

        /* EXPERIENCE */

        .yv-experience {
          position: relative;
          min-height: 410px;
          display: flex;
          align-items: center;
          overflow: hidden;
          background: var(--yv-navy);
        }

        .yv-experience-image,
        .yv-experience-overlay {
          position: absolute;
          inset: 0;
        }

        .yv-experience-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .yv-experience-overlay {
          background: rgba(4,15,29,.87);
        }

        .yv-experience-content {
          position: relative;
          z-index: 2;
          padding: 65px 0;
          text-align: center;
          color: #fff;
          max-width: 720px;
        }

        .yv-experience-icon {
          width: 65px;
          height: 65px;
          border: 1px solid var(--yv-gold);
          color: var(--yv-gold);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 26px;
          margin: 0 auto 20px;
        }

        .yv-experience-content > span {
          color: var(--yv-gold);
          font-size: 14px;
          font-weight: 900;
          letter-spacing: 3px;
        }

        .yv-experience-content h2 {
          font-size: clamp(32px, 4vw, 47px);
          margin: 15px 0;
        }

        .yv-experience-content p {
          color: #fff;
          font-size: 16px;
          line-height: 1.9;
          margin: 0 auto 25px;
          max-width: 580px;
        }

        /* WHY CHOOSE US */

        .yv-benefits {
          background: #eef2f5;
        }

        .yv-benefits-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }

        .yv-benefit-card {
          position: relative;
          background: #fff;
          border: 1px solid #e1e5e9;
          padding: 40px 30px 28px;
          text-align: center;
          overflow: hidden;
          transition: transform .4s ease,
            box-shadow .4s ease;
        }

        .yv-benefit-card:hover {
          transform: translateY(-9px);
          box-shadow: 0 18px 40px rgba(20,38,60,.13);
        }

        .yv-benefit-icon {
          width: 105px;
          height: 105px;
          margin: 0 auto 25px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fff7e7;
          border: 2px solid #f1d59c;
          border-radius: 50%;
          color: #b47b13;
          font-size: 43px;
          transition: .4s ease;
        }

        .yv-benefit-card:hover .yv-benefit-icon {
          background: var(--yv-gold);
          color: #081526;
          transform: scale(1.08) rotate(-5deg);
        }

        .yv-benefit-number {
          position: absolute;
          top: 18px;
          right: 20px;
          color: #d7dce2;
          font-size: 14px;
          font-weight: 900;
        }

        .yv-benefit-content h3 {
          font-size: 22px;
          color: #111;
          margin: 0 0 13px;
          font-weight: 900;
        }

        .yv-benefit-content p {
          color: #252525;
          font-size: 15px;
          line-height: 1.8;
          margin: 0;
        }

        .yv-benefit-bottom {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          border-top: 1px solid #edf0f4;
          margin-top: 23px;
          padding-top: 17px;
          color: #222;
          font-size: 13px;
          font-weight: 800;
        }

        .yv-benefit-bottom svg {
          color: #b47b13;
        }

        /* FAQ */

        .yv-faq {
          background: #fff;
        }

        .yv-faq-grid {
          display: grid;
          grid-template-columns: .85fr 1.15fr;
          gap: 65px;
          align-items: start;
        }

        .yv-faq-intro {
          position: sticky;
          top: 100px;
        }

        .yv-faq-intro h2 {
          font-size: clamp(31px, 3.2vw, 43px);
          line-height: 1.3;
          color: #111;
          margin: 0 0 20px;
          font-weight: 900;
        }

        .yv-faq-intro h2 span {
          color: #a56b09;
        }

        .yv-faq-intro > p {
          font-size: 16px;
          color: #292929;
          line-height: 1.9;
        }

        .yv-faq-contact {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 20px;
          margin-top: 30px;
          background: #f5f7fa;
          border-left: 4px solid var(--yv-gold);
        }

        .yv-faq-contact-icon {
          width: 48px;
          height: 48px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: var(--yv-gold);
          color: #081526;
          border-radius: 50%;
          font-size: 19px;
          flex-shrink: 0;
        }

        .yv-faq-contact strong,
        .yv-faq-contact a {
          display: block;
        }

        .yv-faq-contact strong {
          font-size: 15px;
          color: #111;
          margin-bottom: 5px;
        }

        .yv-faq-contact a {
          font-size: 14px;
          color: #111;
          font-weight: 800;
          text-decoration: none;
        }

        .yv-faq-item {
          border: 1px solid #e3e6ea;
          margin-bottom: 13px;
          background: #fff;
          transition: border-color .3s ease,
            box-shadow .3s ease;
        }

        .yv-faq-active {
          border-color: #d8a63f;
          box-shadow: 0 8px 25px rgba(20,38,60,.06);
        }

        .yv-faq-question {
          width: 100%;
          padding: 21px 20px;
          display: flex;
          align-items: center;
          gap: 15px;
          text-align: left;
          border: none;
          background: transparent;
          color: #111;
          font-family: inherit;
          font-size: 16px;
          line-height: 1.5;
          font-weight: 800;
          cursor: pointer;
        }

        .yv-faq-number {
          color: #b47b13;
          font-size: 14px;
          font-weight: 900;
          flex-shrink: 0;
        }

        .yv-faq-question > span:nth-child(2) {
          flex: 1;
        }

        .yv-faq-chevron {
          color: #a56b09;
          transition: transform .3s ease;
          flex-shrink: 0;
        }

        .yv-faq-active .yv-faq-chevron {
          transform: rotate(180deg);
        }

        .yv-faq-answer {
          padding: 0 24px 22px 53px;
          animation: yvFaqOpen .3s ease;
        }

        .yv-faq-answer p {
          margin: 0;
          color: #262626;
          font-size: 15px;
          line-height: 1.9;
        }

        @keyframes yvFaqOpen {
          from {
            opacity: 0;
            transform: translateY(-7px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* ENQUIRY */

        .yv-enquiry {
          background: #f0f2f5;
        }

        .yv-enquiry-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 75px;
          align-items: center;
        }

        .yv-enquiry-info h2 {
          font-size: clamp(32px, 3.6vw, 45px);
          color: #111;
          line-height: 1.2;
          margin: 0 0 20px;
        }

        .yv-enquiry-info > p {
          color: #252525;
          font-size: 16px;
          line-height: 1.9;
          margin-bottom: 30px;
        }

        .yv-enquiry-detail {
          display: flex;
          align-items: center;
          gap: 15px;
          margin: 20px 0;
        }

        .yv-enquiry-detail-icon {
          width: 50px;
          height: 50px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fff;
          color: #bd851d;
          border-radius: 8px;
        }

        .yv-enquiry-detail small {
          display: block;
          color: #444;
          font-size: 13px;
          margin-bottom: 5px;
        }

        .yv-enquiry-detail a,
        .yv-enquiry-detail strong {
          color: #111;
          font-size: 15px;
          font-weight: 800;
          text-decoration: none;
          overflow-wrap: anywhere;
        }

        .yv-enquiry-form {
          padding: 38px;
          background: #fff;
          border-radius: 10px;
          box-shadow: 0 15px 45px rgba(8,21,38,.08);
          border-top: 4px solid var(--yv-gold);
        }

        .yv-enquiry-form h3 {
          color: #111;
          font-size: 27px;
          margin: 0 0 8px;
        }

        .yv-enquiry-form > p {
          color: #292929;
          font-size: 15px;
          margin: 0 0 25px;
          line-height: 1.7;
        }

        .yv-enquiry-form label {
          display: block;
          color: #111;
          font-size: 15px;
          font-weight: 800;
          margin: 18px 0 9px;
        }

        .yv-enquiry-form label span {
          color: #555;
          font-weight: 400;
        }

        .yv-input-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 15px;
          border: 1px solid #d5dbe2;
          border-radius: 6px;
          background: #fbfcfe;
          transition: border-color .3s ease,
            box-shadow .3s ease;
        }

        .yv-input-wrap:focus-within {
          border-color: var(--yv-gold);
          background: #fff;
          box-shadow: 0 0 0 4px rgba(232,165,43,.12);
        }

        .yv-input-wrap > svg {
          color: #bd851d;
          font-size: 15px;
          flex-shrink: 0;
        }

        .yv-input-wrap input,
        .yv-input-wrap textarea {
          width: 100%;
          border: none;
          outline: none;
          background: transparent;
          padding: 16px 0;
          color: #111;
          font-family: inherit;
          font-size: 15px;
          resize: vertical;
        }

        .yv-input-wrap input::placeholder,
        .yv-input-wrap textarea::placeholder {
          color: #555;
        }

        .yv-textarea-wrap {
          align-items: flex-start;
        }

        .yv-textarea-wrap > svg {
          margin-top: 18px;
        }

        .yv-form-message {
          color: #168d4b !important;
          font-size: 14px !important;
          margin: 13px 0 !important;
        }

        .yv-submit-btn {
          width: 100%;
          margin-top: 22px;
          padding: 17px 20px;
          border: none;
          border-radius: 6px;
          background: #20bd65;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          font-size: 15px;
          font-weight: 900;
          cursor: pointer;
          transition: .3s ease;
        }

        .yv-submit-btn:hover {
          transform: translateY(-3px);
          background: #159d50;
        }

        .yv-submit-btn svg {
          font-size: 20px;
        }

        .yv-form-note {
          display: block;
          text-align: center;
          color: #444;
          font-size: 12px;
          margin-top: 13px;
        }

        /* FINAL CTA */

        .yv-final-cta {
          background: var(--yv-navy);
          padding: 65px 0;
          color: #fff;
        }

        .yv-final-cta-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        .yv-final-cta-inner > div:first-child {
          max-width: 650px;
        }

        .yv-final-cta-inner > div:first-child > span {
          color: var(--yv-gold);
          font-size: 13px;
          letter-spacing: 2px;
          font-weight: 900;
        }

        .yv-final-cta h2 {
          font-size: clamp(29px, 3.2vw, 41px);
          margin: 12px 0;
        }

        .yv-final-cta p {
          color: #fff;
          font-size: 15px;
          line-height: 1.8;
          margin: 0;
        }

        .yv-btn-light {
          background: #fff;
          color: var(--yv-navy);
        }

        .yv-btn-light:hover {
          background: var(--yv-gold);
        }

        .yv-btn-whatsapp {
          background: #20bd65;
          color: #fff;
        }

        .yv-btn-whatsapp:hover {
          background: #159d50;
        }

        /* SCROLL REVEAL */

        .yv-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity .7s ease,
            transform .7s ease;
        }

        .yv-reveal.yv-home-show {
          opacity: 1;
          transform: translateY(0);
        }

        .yv-services-grid .yv-service-card:nth-child(3n + 2) {
          transition-delay: .08s;
        }

        .yv-services-grid .yv-service-card:nth-child(3n) {
          transition-delay: .16s;
        }

        /* TABLET */

        @media (max-width: 1050px) {
          .yv-services-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .yv-about-grid,
          .yv-enquiry-grid {
            gap: 40px;
          }

          .yv-faq-grid {
            gap: 35px;
          }

          .yv-container {
            width: 90%;
          }
        }

        /* MOBILE */

        @media (max-width: 700px) {

          .yv-container {
            width: 90%;
          }

          .yv-hero {
            height: 650px;
            min-height: 570px;
          }

          .yv-hero-content {
            left: 6%;
            right: 6%;
            max-width: none;
          }

          .yv-hero-content h1 {
            font-size: 39px;
          }

          .yv-hero-content p {
            font-size: 16px;
            line-height: 1.8;
          }

          .yv-hero-subtitle {
            font-size: 13px;
          }

          .yv-hero-bottom {
            padding: 14px 6%;
            font-size: 12px;
          }

          .yv-hero-indicators {
            left: 6%;
            bottom: 75px;
          }

          .yv-marquee-section {
            padding: 22px 0;
          }

          .yv-marquee-item {
            font-size: 15px;
            padding: 0 20px;
          }

          .yv-section {
            padding: 65px 0;
          }

          .yv-about-grid,
          .yv-enquiry-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .yv-about-image {
            min-height: 340px;
          }

          .yv-about-image img {
            height: 340px;
          }

          .yv-about-image-label {
            right: -5px;
            bottom: 15px;
          }

          .yv-about-content h2 {
            font-size: 34px;
          }

          .yv-about-content > p {
            font-size: 16px;
          }

          .yv-about-list li {
            font-size: 15px;
          }

          .yv-support-inner {
            flex-wrap: wrap;
            gap: 18px;
            padding: 28px 0;
          }

          .yv-support-image {
            width: 75px;
            height: 75px;
          }

          .yv-support-content {
            flex: 1;
            min-width: 190px;
          }

          .yv-support-content h2 {
            font-size: 23px;
          }

          .yv-support-content p {
            font-size: 15px;
          }

          .yv-support-call {
            width: 100%;
            justify-content: center;
          }

          .yv-services-grid,
          .yv-benefits-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .yv-service-image {
            height: 240px;
          }

          .yv-service-content h3 {
            min-height: 0;
            font-size: 21px;
          }

          .yv-service-content > p {
            font-size: 16px;
          }

          .yv-service-content li {
            font-size: 15px;
          }

          .yv-service-actions a {
            font-size: 15px;
          }

          .yv-section-heading h2 {
            font-size: 34px;
          }

          .yv-section-heading p {
            font-size: 16px;
          }

          .yv-benefit-card {
            padding: 35px 25px 25px;
          }

          .yv-benefit-icon {
            width: 100px;
            height: 100px;
            font-size: 42px;
          }

          .yv-benefit-content h3 {
            font-size: 23px;
          }

          .yv-benefit-content p {
            font-size: 16px;
          }

          .yv-experience {
            min-height: 390px;
          }

          .yv-experience-content p {
            font-size: 16px;
          }

          .yv-faq-grid {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .yv-faq-intro {
            position: static;
          }

          .yv-faq-intro h2 {
            font-size: 34px;
          }

          .yv-faq-intro > p {
            font-size: 16px;
          }

          .yv-faq-question {
            padding: 19px 14px;
            gap: 11px;
            font-size: 16px;
          }

          .yv-faq-number {
            font-size: 13px;
          }

          .yv-faq-answer {
            padding: 0 18px 20px 42px;
          }

          .yv-faq-answer p {
            font-size: 15px;
          }

          .yv-enquiry-form {
            padding: 27px 21px;
          }

          .yv-enquiry-form h3 {
            font-size: 26px;
          }

          .yv-enquiry-info h2 {
            font-size: 35px;
          }

          .yv-enquiry-info > p {
            font-size: 16px;
          }

          .yv-enquiry-form label {
            font-size: 15px;
          }

          .yv-input-wrap input,
          .yv-input-wrap textarea {
            font-size: 16px;
          }

          .yv-final-cta-inner {
            flex-direction: column;
            align-items: flex-start;
          }

          .yv-final-cta h2 {
            font-size: 32px;
          }

          .yv-final-cta p {
            font-size: 16px;
          }

          .yv-final-cta-buttons {
            width: 100%;
          }

          .yv-final-cta-buttons .yv-btn {
            flex: 1;
          }
        }

        @media (max-width: 420px) {

          .yv-hero-content h1 {
            font-size: 35px;
          }

          .yv-hero-buttons {
            align-items: stretch;
            flex-direction: column;
            max-width: 240px;
          }

          .yv-hero-bottom {
            font-size: 10px;
          }

          .yv-section-heading h2 {
            font-size: 31px;
          }

          .yv-service-actions {
            grid-template-columns: 1fr 1fr;
          }

          .yv-service-count {
            font-size: 13px;
            gap: 8px;
            padding: 13px;
          }

          .yv-faq-question {
            font-size: 15px;
          }

          .yv-faq-answer {
            padding-left: 40px;
          }

          .yv-final-cta-buttons {
            flex-direction: column;
            align-items: stretch;
          }

          .yv-final-cta-buttons .yv-btn {
            width: 100%;
          }
        }

        /* ACCESSIBILITY */

        @media (prefers-reduced-motion: reduce) {
          .yv-home *,
          .yv-home *::before,
          .yv-home *::after {
            animation: none !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }

          .yv-reveal {
            opacity: 1;
            transform: none;
          }
        }

      `}</style>
    </main>
  );
};

export default Home;
