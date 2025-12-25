import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-bg">
      <section className="about-section">
        <div className="about-wrapper">
          
          {/* Left */}
          <div className="about-left">
            <h2>About</h2>
          </div>

          {/* Right */}
          <div className="about-right">
            <p className="about-text">
              Prerna <span>(she/her)</span> is a frontend-focused developer and UI
              designer with a strong passion for building clean, user-centric
              digital experiences. She enjoys turning complex ideas into simple,
              elegant interfaces using modern web technologies.
            </p>

            <p className="about-text">
              With hands-on experience in React, JavaScript, and design systems,
              Prerna blends logic with creativity to craft products that feel
              intuitive, fast, and visually refined. Always curious, always
              learning — ready to take on meaningful challenges.
            </p>

            <div className="about-meta">
              <span>BUILDING AT THE INTERSECTION OF</span>
              <div className="tags">
                <div className="tag">HTML</div>
                <div className="tag">UI / UX</div>
                <div className="tag">Version Control</div>
                <div className="tag">Design Systems</div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default About;
