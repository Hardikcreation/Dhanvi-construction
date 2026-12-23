import React, { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight, ArrowUpRight, Building2, Facebook,
  House, Landmark, MapPin, Menu, MessageCircle, Phone, Play,
  Ruler, Send, X, Youtube
} from "lucide-react";

const PHONE = "919977068913";
const PHONE_DISPLAY = "+91 99770 68913";
const WHATSAPP_BASE = `https://wa.me/${PHONE}`;
const LOGO = `${import.meta.env.BASE_URL}dhanvi-logo.png`;
const YOUTUBE_URL = "https://www.youtube.com/@JD_Construction_videos";
const FACEBOOK_URL = "https://www.facebook.com/share/1A8CLPqg2v/";
const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Dhanvi Construction, I would like to enquire about your construction services.";

const FALLBACK_IMAGE =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">' +
      '<rect width="800" height="500" fill="#deddd6"/>' +
      '<path d="M0 400 200 300 400 360 600 250 800 330V500H0Z" fill="#cfcec6"/>' +
      '<path d="M270 330V190l80-45 80 45v140M300 220h20m40 0h20m-40 35h20m-40 35h20" fill="none" stroke="#9a9c93" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<text x="400" y="445" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#6f726a">Illustrative image unavailable</text>' +
    "</svg>"
  );

const unsplash = (id, w, q = 78) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;
const unsplashSrcSet = (id, widths, q = 78) =>
  widths.map((w) => `${unsplash(id, w, q)} ${w}w`).join(", ");

const HERO_IMAGE_SMALL = unsplash("photo-1600585154340-be6161a56a0c", 1100, 78);
const HERO_IMAGE_LARGE = unsplash("photo-1600585154340-be6161a56a0c", 2000, 78);
const INTRO_IMAGE_ID = "photo-1487958449943-2429e8be8625";
const VIDEO_IMAGE_ID = "photo-1541888946425-d81bb19240f5";

const services = [
  {
    number: "01",
    icon: House,
    title: "Residential House Construction",
    text: "End-to-end home construction, from foundation to finishing, planned around your space and requirements."
  },
  {
    number: "02",
    icon: Building2,
    title: "Auditorium Construction",
    text: "Civil construction for auditoriums and public assembly spaces, with attention to structure, usability and finish."
  },
  {
    number: "03",
    icon: Landmark,
    title: "Railway Boundary Wall Works",
    text: "Boundary wall construction and related civil work executed with careful site coordination and workmanship."
  },
  {
    number: "04",
    icon: Ruler,
    title: "Civil Engineering & Infrastructure Works",
    text: "Practical civil engineering and infrastructure execution, including planning support and on-site coordination."
  }
];

const projects = [
  {
    type: "Residential",
    title: "Residential House Construction",
    imageId: "photo-1600607687939-ce8a6c25118c",
    sizes: "(max-width: 650px) 100vw, 60vw",
    className: "project-large"
  },
  {
    type: "Infrastructure",
    title: "Railway Boundary Wall Works",
    imageId: "photo-1504307651254-35680f356dfd",
    sizes: "(max-width: 650px) 100vw, 40vw",
    className: ""
  },
  {
    type: "Institutional",
    title: "Auditorium Construction",
    imageId: "photo-1487958449943-2429e8be8625",
    sizes: "(max-width: 650px) 100vw, 40vw",
    className: ""
  }
];

const process = [
  ["01", "Understand", "We start by understanding your project needs, site and expectations."],
  ["02", "Plan", "We discuss the scope, practical requirements and a suitable way forward."],
  ["03", "Build", "Work is coordinated on site with a focus on workmanship and progress."],
  ["04", "Handover", "We review the completed work and coordinate the next steps with you."]
];

function IllustrationImage({ imageId, alt, sizes, className, width = 1200, height = 800, eager = false }) {
  const [failed, setFailed] = useState(false);
  return (
    <img
      className={className}
      src={failed ? FALLBACK_IMAGE : unsplash(imageId, 1000)}
      srcSet={failed ? undefined : unsplashSrcSet(imageId, [600, 1000, 1400])}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

function WhatsAppLink({ children, className = "", message = DEFAULT_WHATSAPP_MESSAGE, ...rest }) {
  return (
    <a
      className={className}
      href={`${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      {...rest}
    >
      {children}
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Projects", "#projects"],
    ["Contact", "#contact"]
  ];

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (e) => {
      if (!headerRef.current?.contains(e.target)) setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 650) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    document.body.classList.add("menu-open");

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="container nav-wrap">
        <a href="#home" className="brand" onClick={() => setOpen(false)} aria-label="Dhanvi Construction — home">
          <img src={LOGO} alt="Dhanvi Construction logo" className="brand-logo" width="512" height="512" />
        </a>

        <nav id="primary-navigation" className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <WhatsAppLink
            className="nav-cta"
            message="Hello Dhanvi Construction, I would like to discuss a project."
            onClick={() => setOpen(false)}
          >
            Let's Talk <ArrowUpRight size={16} aria-hidden="true" />
          </WhatsAppLink>
        </nav>

        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}

function SectionLabel({ children }) {
  return <div className="section-label"><span aria-hidden="true" />{children}</div>;
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-image" aria-hidden="true" />
      <div className="hero-shade" aria-hidden="true" />
      <div className="container hero-content">
        <SectionLabel>BUILDING TRUST. CREATING VALUE.</SectionLabel>
        <h1>Strong foundations.<br /><em>Lasting spaces.</em></h1>
        <p className="hero-intro">Civil construction and infrastructure work, delivered with care, commitment and a practical approach.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Explore our work <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <WhatsAppLink className="button button-glass">
            Discuss your project <ArrowUpRight size={17} aria-hidden="true" />
          </WhatsAppLink>
        </div>
        <div className="hero-bottom">
          <div className="hero-location"><MapPin size={15} aria-hidden="true" /> Bhopal, Madhya Pradesh</div>
          <div className="hero-scroll">SCROLL TO EXPLORE <ArrowDownRight size={15} aria-hidden="true" /></div>
        </div>
      </div>
      <div className="hero-side-note" aria-hidden="true">DHANVI CONSTRUCTION · BHOPAL, MADHYA PRADESH</div>
    </section>
  );
}

function Intro() {
  return (
    <section className="intro section-pad" id="about">
      <div className="container intro-grid">
        <div className="intro-left">
          <SectionLabel>ABOUT DHANVI CONSTRUCTION</SectionLabel>
          <h2>We believe every great structure begins with <em>trust.</em></h2>
          <div className="intro-photo-wrap">
            <IllustrationImage
              imageId={INTRO_IMAGE_ID}
              alt="Illustrative modern building architecture, not a photograph of a Dhanvi Construction project"
              sizes="(max-width: 650px) 100vw, 50vw"
              className="intro-photo"
            />
            <div className="photo-tag">BUILT ON COMMITMENT</div>
            <span className="photo-credit">Illustrative visual</span>
          </div>
        </div>
        <div className="intro-right">
          <p className="lead">A construction partner for homes, buildings and infrastructure work.</p>
          <p>Dhanvi Construction is a Bhopal-based civil construction business led by Jaideep Prajapati. With 5 years of experience, we bring a hands-on approach to residential house construction and civil infrastructure works.</p>
          <p>From the first conversation to on-site execution, our focus is on understanding the requirement, communicating clearly and doing the work responsibly.</p>
          <div className="owner-card">
            <div className="owner-avatar" aria-hidden="true">JP</div>
            <div><strong>Jaideep Prajapati</strong><span>Owner · Dhanvi Construction</span></div>
            <ArrowUpRight className="owner-arrow" size={20} aria-hidden="true" />
          </div>
          <a href="#contact" className="text-link">
            Get to know us <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="stats-band" aria-labelledby="stats-heading">
      <h2 id="stats-heading" className="sr-only">Experience and service overview</h2>
      <div className="container stats-grid">
        <div className="stat-intro"><span>OUR EXPERIENCE</span><p>Experience that<br />keeps us moving.</p></div>
        <div className="stat"><strong>05</strong><small>Years of experience</small></div>
        <div className="stat"><strong>04</strong><small>Core service areas</small></div>
        <div className="stat"><strong>Bhopal</strong><small>Madhya Pradesh, India</small></div>
      </div>
      <div className="container stat-note">Dhanvi Construction · Owner: Jaideep Prajapati · {PHONE_DISPLAY}</div>
    </section>
  );
}

function Services() {
  return (
    <section className="services section-pad" id="services">
      <div className="container">
        <div className="section-heading">
          <div><SectionLabel>WHAT WE DO</SectionLabel><h2>Construction expertise<br />for <em>real-world needs.</em></h2></div>
          <p>Our work spans residential spaces and civil construction requirements. Tell us what you have in mind and let's discuss the scope.</p>
        </div>
        <div className="service-grid">
          {services.map(({ number, icon: Icon, title, text }) => (
            <article className="service-card" key={number}>
              <div className="service-top"><span>{number}</span><Icon size={25} strokeWidth={1.5} aria-hidden="true" /></div>
              <h3>{title}</h3><p>{text}</p>
              <a href="#contact" aria-label={`Enquire about ${title}`}>
                <ArrowUpRight size={20} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="projects section-pad" id="projects">
      <div className="container">
        <div className="section-heading projects-heading">
          <div><SectionLabel>SCOPE OF WORK</SectionLabel><h2>Made to stand<br /><em>the test of time.</em></h2></div>
          <div className="project-heading-right">
            <p>A glimpse into the types of construction work we undertake. Contact us to discuss your project and available details.</p>
            <a href="#contact" className="text-link">
              Discuss a similar project <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="project-grid">
          {projects.map((project, i) => (
            <article className={`project-card ${project.className}`} key={project.title}>
              <IllustrationImage
                imageId={project.imageId}
                alt={`Illustrative ${project.type.toLowerCase()} construction visual, not a photographed Dhanvi Construction project`}
                sizes={project.sizes}
                className="project-image"
              />
              <div className="project-overlay" aria-hidden="true" />
              <div className="project-info">
                <span>{project.type}</span><h3>{project.title}</h3>
                <small>Illustrative visual · Details on request</small>
              </div>
              <div className="project-number" aria-hidden="true">0{i + 1}</div>
              <a href="#contact" className="project-link" aria-label={`Enquire about ${project.title}`} />
            </article>
          ))}
        </div>
        <p className="image-disclaimer">Images shown are illustrative stock visuals, not confirmed photographs of completed Dhanvi Construction projects. Project details are available on request.</p>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="approach section-pad">
      <div className="container approach-grid">
        <div className="approach-copy">
          <SectionLabel>HOW WE WORK</SectionLabel>
          <h2>A clear process.<br /><em>A committed team.</em></h2>
          <p>Good construction starts with clear communication. We keep the conversation practical, so expectations and next steps are understood from the beginning.</p>
          <WhatsAppLink className="button button-dark">
            Start a conversation <ArrowUpRight size={17} aria-hidden="true" />
          </WhatsAppLink>
        </div>
        <div className="process-list">
          {process.map(([num, title, desc]) => (
            <div className="process-item" key={num}>
              <span className="process-num">{num}</span>
              <div><h3>{title}</h3><p>{desc}</p></div>
              <ArrowUpRight size={18} aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VideoSocial() {
  return (
    <section className="video-section" aria-labelledby="video-heading">
      <div className="container video-grid">
        <div className="video-copy">
          <SectionLabel>VIDEOS &amp; UPDATES</SectionLabel>
          <h2 id="video-heading">Work in progress.<br /><em>Stories in every detail.</em></h2>
          <p>Visit the JD Construction Videos channel for construction-related videos and updates.</p>
          <a
            className="button button-primary"
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit JD Construction Videos on YouTube (opens in a new tab)"
          >
            Visit YouTube channel <Youtube size={17} aria-hidden="true" />
          </a>
        </div>
        <a
          className="video-image"
          href={YOUTUBE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit JD Construction Videos on YouTube (opens in a new tab)"
        >
          <IllustrationImage
            imageId={VIDEO_IMAGE_ID}
            alt="Illustrative construction site with scaffolding"
            sizes="(max-width: 650px) 100vw, 60vw"
          />
          <span className="play-button" aria-hidden="true"><Play fill="currentColor" size={22} /></span>
          <span className="video-caption">JD CONSTRUCTION VIDEOS <ArrowUpRight size={17} aria-hidden="true" /></span>
        </a>
      </div>
    </section>
  );
}

const INITIAL_FORM = {
  name: "",
  phone: "",
  category: "Residential house construction",
  location: "",
  details: ""
};

function validateForm(values) {
  const errors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  const phone = values.phone.replace(/[\s()-]/g, "");
  if (!/^(\+91)?[6-9]\d{9}$/.test(phone)) {
    errors.phone = "Enter a valid 10-digit Indian mobile number, e.g. 99770 68913.";
  }
  if (values.location.trim().length > 100) {
    errors.location = "Please keep the location under 100 characters.";
  }
  if (values.details.trim().length > 1000) {
    errors.details = "Please keep your description under 1000 characters.";
  }
  return errors;
}

function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [preparedUrl, setPreparedUrl] = useState("");
  const [status, setStatus] = useState("");
  const formRef = useRef(null);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    setStatus("");
    setPreparedUrl("");
  };

  const submit = (e) => {
    e.preventDefault();
    const nextErrors = validateForm(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("");
      setPreparedUrl("");
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(`field-${firstField}`)?.focus();
      return;
    }

    setErrors({});
    const message = [
      "Hello Dhanvi Construction, I would like to enquire about a project.",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Project type: ${form.category}`,
      `Location: ${form.location.trim() || "Not specified"}`,
      `Requirements: ${form.details.trim() || "I would like to discuss this."}`
    ].join("\n");
    const url = `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
    setPreparedUrl(url);
    setStatus("Your enquiry is ready in WhatsApp. Please review the message and press Send there. Nothing has been sent automatically.");
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="contact section-pad" id="contact">
      <div className="container">
        <div className="contact-heading"><SectionLabel>GET IN TOUCH</SectionLabel><h2>Have a project in mind?<br /><em>Let's build it together.</em></h2></div>
        <div className="contact-grid">
          <div className="contact-details">
            <p>Share a few details about your project. We'll connect with you to understand the requirement and discuss the next step.</p>
            <div className="contact-method"><span aria-hidden="true"><Phone size={18} /></span><div><small>CALL US</small><a href={`tel:+${PHONE}`}>{PHONE_DISPLAY}</a></div></div>
            <div className="contact-method"><span aria-hidden="true"><MapPin size={18} /></span><div><small>LOCATION</small><strong>Bhopal, Madhya Pradesh, India</strong></div></div>
            <div className="contact-method"><span aria-hidden="true"><MessageCircle size={18} /></span><div><small>WHATSAPP</small><WhatsAppLink message="Hello Dhanvi Construction, I would like to discuss a project.">Chat directly with us <ArrowUpRight size={14} aria-hidden="true" /></WhatsAppLink></div></div>
            <div className="social-links">
              <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" aria-label="JD Construction Videos on YouTube (opens in a new tab)"><Youtube aria-hidden="true" /></a>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Dhanvi Construction on Facebook (opens in a new tab)"><Facebook aria-hidden="true" /></a>
            </div>
          </div>
          <form className="enquiry-form" onSubmit={submit} noValidate ref={formRef}>
            <div className="form-title"><h3>Tell us about your project</h3><span>Fields marked * are required</span></div>
            <div className="form-row">
              <label htmlFor="field-name">Your name *<input id="field-name" name="name" value={form.name} onChange={update} placeholder="Enter your name" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "error-name" : undefined} /></label>
              <label htmlFor="field-phone">Phone number *<input id="field-phone" name="phone" value={form.phone} onChange={update} placeholder="e.g. 99770 68913" inputMode="tel" autoComplete="tel" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "error-phone" : undefined} /></label>
            </div>
            {errors.name && <p className="form-error" id="error-name" role="alert">{errors.name}</p>}
            {errors.phone && <p className="form-error" id="error-phone" role="alert">{errors.phone}</p>}
            <label htmlFor="field-category">Project category<select id="field-category" name="category" value={form.category} onChange={update}><option>Residential house construction</option><option>Auditorium construction</option><option>Railway boundary wall works</option><option>Civil engineering &amp; infrastructure works</option><option>Other civil work</option></select></label>
            <label htmlFor="field-location">Project location<input id="field-location" name="location" value={form.location} onChange={update} placeholder="City / area" autoComplete="address-level2" aria-invalid={Boolean(errors.location)} aria-describedby={errors.location ? "error-location" : undefined} /></label>
            {errors.location && <p className="form-error" id="error-location" role="alert">{errors.location}</p>}
            <label htmlFor="field-details">Tell us a little more<textarea id="field-details" name="details" value={form.details} onChange={update} rows="4" placeholder="Describe your project or requirements..." aria-invalid={Boolean(errors.details)} aria-describedby={errors.details ? "error-details" : undefined} /></label>
            {errors.details && <p className="form-error" id="error-details" role="alert">{errors.details}</p>}
            <button className="button button-primary form-submit" type="submit">
              Send enquiry on WhatsApp <Send size={16} aria-hidden="true" />
            </button>
            {status && (
              <div className="form-status" role="status">
                <p>{status}</p>
                {preparedUrl && (
                  <a className="form-fallback-link" href={preparedUrl} target="_blank" rel="noopener noreferrer">
                    Open WhatsApp enquiry <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
            <p className="form-note">Your details will be added to a WhatsApp message. You can review and send it in WhatsApp.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <a href="#home" className="brand" aria-label="Dhanvi Construction — back to top">
          <img src={LOGO} alt="Dhanvi Construction logo" className="brand-logo" width="512" height="512" loading="lazy" />
        </a>
        <p>Building with purpose.<br />Creating with commitment.</p>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#about">About</a><a href="#services">Services</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
        </nav>
        <WhatsAppLink className="footer-contact">
          Let's talk <ArrowUpRight size={16} aria-hidden="true" />
        </WhatsAppLink>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Dhanvi Construction · Owner: Jaideep Prajapati</span>
        <span>Bhopal, Madhya Pradesh, India · {PHONE_DISPLAY}</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <Intro />
        <Stats />
        <Services />
        <Projects />
        <Approach />
        <VideoSocial />
        <Contact />
      </main>
      <Footer />
      <WhatsAppLink
        className="floating-whatsapp"
        aria-label="Chat on WhatsApp with Dhanvi Construction"
        message="Hello Dhanvi Construction, I found your website and would like to enquire."
      >
        <MessageCircle size={21} aria-hidden="true" /><span>Chat on WhatsApp</span>
      </WhatsAppLink>
    </>
  );
}
