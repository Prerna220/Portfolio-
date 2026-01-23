import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Nav.css";

const Nav = () => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // hero visible → show nav
        // hero crossed → hide nav
        setHidden(!entry.isIntersecting);
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(hero);

    return () => observer.disconnect();
  }, []);

  return (
    <nav className={`nav ${hidden ? "nav-hidden" : ""}`}>
      <div className="nav-container">
        <div className="nav-logo">
          portfolio<span>.</span>
        </div>

        <Link to="/contact" className="nav-btn">
          Let’s connect
        </Link>
      </div>
    </nav>
  );
};

export default Nav;
