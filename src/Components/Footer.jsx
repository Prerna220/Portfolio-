import "./Footer.css";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* LEFT */}
        <div className="footer-left">
          <h3 className="footer-title">
            Designing & developing <br />
            thoughtful web experiences
          </h3>

          <p className="footer-subtext">
            Let’s connect and build something meaningful together.
          </p>

          <div className="footer-socials">
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.behance.net/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Behance
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div className="footer-right">
          <button className="back-to-top" onClick={scrollToTop}>
            Back to top ↑
          </button>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>
          Designed & developed by <span>Prerna Salian</span>
        </p>
        <p>© 2025 All rights reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
