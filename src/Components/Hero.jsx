import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

const roles = ["FRONT-END DEVELOPER", "UI UX DESIGNER"];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && text.length < currentRole.length) {
      timeout = setTimeout(() => {
        setText(currentRole.slice(0, text.length + 1));
      }, 120);
    } else if (isDeleting && text.length > 0) {
      timeout = setTimeout(() => {
        setText(currentRole.slice(0, text.length - 1));
      }, 80);
    } else if (!isDeleting && text.length === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1200);
    } else if (isDeleting && text.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section id="hero" className="hero">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-pill">
          <span className="typing">{text}</span>
        </div>

        <h1 className="hero-title">
          Building clean, scalable <br />
          and user-focused <br />
          web interfaces
        </h1>

        <p className="hero-desc">
          Focused on creating responsive, accessible, and visually refined
          interfaces using modern frontend technologies and design systems.
          <br />
          <span>Design and code, under one roof.</span>
        </p>

        <div className="hero-actions">
          <a
            href="/Prerna_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            View Resume
          </a>

          {/* 🔥 LINK TO WORK COMPONENT */}
          <Link to="/work" className="btn-secondary">
            See work
          </Link>
        </div>

        <p className="hero-note">
          <span className="actively">Actively</span> seeking frontend / UI developer
          roles
        </p>

        <div className="availability-badge">
          <span className="status-dot"></span>
          Available for New Project
        </div>
      </div>
<br />

  <div className="logo-slider">
  <div className="logo-track">
    {/* FIRST SET */}
    <span>HTML</span>
    <span>CSS</span>
    <span>JavaScript</span>
    <span>React</span>
    <span>Figma</span>
    <span>Framer</span>
    <span>SQL</span>
    <span>PowerBI</span>

    {/* DUPLICATE SET (for seamless loop) */}
    <span>HTML</span>
    <span>CSS</span>
    <span>JavaScript</span>
    <span>React</span>
    <span>Figma</span>
    <span>Framer</span>
    <span>SQL</span>
    <span>PowerBI</span>
  </div>
</div>

    </section>
  );
};

export default Hero;
