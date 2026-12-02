import { useState } from "react";
import "./App.css";

const services = [
  {
    number: "01",
    icon: "⌘",
    title: "IT Consulting",
    description:
      "Navigate complex technology decisions with expert guidance. We help businesses modernize infrastructure, strengthen security, and build scalable IT strategies.",
    tags: ["IT Strategy", "Cloud Solutions", "Digital Transformation"],
  },
  {
    number: "02",
    icon: "◈",
    title: "Management Consulting",
    description:
      "Turn business challenges into opportunities. We help organizations improve operations, optimize processes, and develop strategies for sustainable growth.",
    tags: ["Business Strategy", "Process Optimization", "Growth"],
  },
  {
    number: "03",
    icon: "</>",
    title: "Software Development",
    description:
      "Build digital products that make a difference. From mobile applications to powerful web platforms, we deliver software designed around your business.",
    tags: ["Web Development", "Mobile Apps", "Custom Software"],
  },
  {
    number: "04",
    icon: "⌁",
    title: "Data Science",
    description:
      "Unlock the value hidden in your data. We transform complex datasets into actionable insights using analytics, machine learning, and intelligent automation.",
    tags: ["Data Analytics", "Machine Learning", "AI Solutions"],
  },
];

const capabilities = [
  "Business and technology strategy",
  "Custom web and mobile applications",
  "Data-driven decision making",
  "Process automation and optimization",
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const service = formData.get("service");
    const message = formData.get("message");

    const subject = encodeURIComponent(
      `Business Inquiry: ${service}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${message}`
    );

    // Replace this with your business email address.
    window.location.href =
      `mailto:hello@khariassociates.in?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <div className="app">
      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">K</span>
          <span className="brand-text">
            <strong>KHARI</strong>
            <span>ASSOCIATES</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" className="nav-cta" onClick={closeMenu}>
            Let's Talk <span>↗</span>
          </a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot" />
              YOUR PARTNER IN DIGITAL TRANSFORMATION
            </div>

            <h1>
              Ideas into
              <br />
              <span className="gradient-text">Impact.</span>
            </h1>

            <p className="hero-description">
              We help ambitious businesses solve complex challenges
              through technology, strategy, and data-driven innovation.
            </p>

            <div className="hero-actions">
              <a href="#services" className="btn btn-primary">
                Explore Our Services <span>↗</span>
              </a>
              <a href="#about" className="btn btn-secondary">
                Discover Our Approach
              </a>
            </div>

            <div className="hero-trust">
              <span className="trust-line" />
              <p>
                Strategy meets technology.
                <br />
                Results that move business forward.
              </p>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="visual-core">
              <div className="core-inner">
                <span>K</span>
              </div>
            </div>

            <div className="floating-card card-top">
              <span className="card-icon blue">↗</span>
              <div>
                <strong>Business Growth</strong>
                <span>Strategy & Innovation</span>
              </div>
            </div>

            <div className="floating-card card-bottom">
              <span className="card-icon green">⌁</span>
              <div>
                <strong>Data Intelligence</strong>
                <span>Insights into Action</span>
              </div>
            </div>

            <div className="visual-caption">
              <span>01 / 04</span>
              <span>Technology. Strategy. Results.</span>
            </div>
          </div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
          </div>
        </section>

        {/* Services */}
        <section className="services section" id="services">
          <div className="section-heading">
            <div>
              <span className="section-label">WHAT WE DO</span>
              <h2>
                Expertise that
                <br />
                <span className="gradient-text">moves you forward.</span>
              </h2>
            </div>

            <p>
              We bring business insight and technical expertise together
              to help you solve today's challenges and prepare for tomorrow.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-top">
                  <span className="service-number">
                    {service.number}
                  </span>
                  <span className="service-icon">
                    {service.icon}
                  </span>
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="service-link"
                  aria-label={`Discuss ${service.title}`}
                >
                  Discuss your project <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* About */}
        <section className="about section" id="about">
          <div className="about-visual">
            <div className="about-decoration">
              <div className="about-grid" />
              <div className="about-center">
                <span>KA</span>
                <p>Ideas. Innovation. Impact.</p>
              </div>
              <span className="about-tag tag-one">STRATEGY</span>
              <span className="about-tag tag-two">TECHNOLOGY</span>
              <span className="about-tag tag-three">GROWTH</span>
            </div>
          </div>

          <div className="about-content">
            <span className="section-label">ABOUT KHARI ASSOCIATES</span>

            <h2>
              Your vision.
              <br />
              <span className="gradient-text">Our expertise.</span>
            </h2>

            <p className="about-description">
              At Khari Associates, we believe that meaningful progress
              happens when business strategy and technology work together.
            </p>

            <p className="about-description">
              We partner with organizations to understand their unique
              challenges, develop practical solutions, and turn ambitious
              ideas into measurable business outcomes.
            </p>

            <div className="capabilities">
              {capabilities.map((capability) => (
                <div className="capability" key={capability}>
                  <span className="check">✓</span>
                  {capability}
                </div>
              ))}
            </div>

            <a href="#contact" className="btn btn-primary">
              Work With Us <span>↗</span>
            </a>
          </div>
        </section>

        {/* Contact */}
        <section className="contact section" id="contact">
          <div className="contact-heading">
            <span className="section-label">LET'S BUILD SOMETHING GREAT</span>
            <h2>
              Have a challenge?
              <br />
              <span className="gradient-text">Let's solve it.</span>
            </h2>
            <p>
              Tell us about your business goals. Let's explore how
              Khari Associates can help you move forward.
            </p>

            <div className="contact-detail">
              <span className="contact-icon">✉</span>
              <div>
                <span>Email us</span>
                <a href="mailto:hello@khariassociates.in">
                  hello@khariassociates.in
                </a>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading">
              <h3>Start a conversation</h3>
              <p>Fill in the details below and we'll get in touch.</p>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@company.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="service">How can we help?</label>
              <select id="service" name="service" required defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                <option>IT Consulting</option>
                <option>Management Consulting</option>
                <option>Software Development</option>
                <option>Data Science</option>
                <option>Other / General Inquiry</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Tell us about your project</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="What are you looking to achieve?"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary form-submit">
              Send Inquiry <span>↗</span>
            </button>

            {submitted && (
              <p className="form-note" role="status">
                Your email application should open with your inquiry.
                Please send the email to complete your request.
              </p>
            )}

            <p className="form-note">
              Your information will only be used to respond to your inquiry.
            </p>
          </form>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="brand">
          <span className="brand-mark">K</span>
          <span className="brand-text">
            <strong>KHARI</strong>
            <span>ASSOCIATES</span>
          </span>
        </a>

        <p>
          Technology. Strategy. Results.
          <br />
          © {new Date().getFullYear()} Khari Associates. All rights reserved.
        </p>

        <a href="#home" className="back-to-top">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}

export default App;