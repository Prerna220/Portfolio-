import { Link } from "react-router-dom";
import "./Nav.css";

const Nav = () => {
  return (
    <nav className="nav">
      <div className="nav-container">
        {/* LEFT LOGO */}
        <div className="nav-logo">
          Port<span>.</span>Folio
        </div>

        {/* RIGHT BUTTON */}
        <Link to="/contact" className="nav-btn">
          Let’s connect
        </Link>
      </div>
    </nav>
  );
};

export default Nav;
