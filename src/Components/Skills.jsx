import "./Skills.css";
import { FaFigma } from "react-icons/fa";
import { FaWebflow } from "react-icons/fa6";
import { IoLogoGoogle } from "react-icons/io5";


const Skills = () => {
  return (
    <section className="skills-section">
      <h2 className="skills-heading">
        DESIGN AND DEVELOPMENT <br /> SOLUTIONS
      </h2>

      <div className="skills-grid">
        {/* Card 1 */}
        <div className="skill-card">
          <div className="skill-icon"><FaFigma />
</div>
          <h3>Digital Design</h3>
          <p>
            I create sitemaps, wireframes, prototypes, and pixel-perfect Figma
            designs with a focus on usability, intuitive user interactions, and
            turning ideas into engaging digital experiences.
          </p>
        </div>

        {/* Card 2 */}
        <div className="skill-card">
          <div className="skill-icon"><FaWebflow />
</div>
          <h3>Webflow Development</h3>
          <p>
            Webflow allows me to develop dynamic websites featuring animations,
            interactions, and responsive layouts that deliver an engaging user
            experience across all devices.
          </p>
        </div>

        {/* Card 3 */}
        <div className="skill-card">
          <div className="skill-icon"><IoLogoGoogle />
</div>
          <h3>SEO</h3>
          <p>
            I build websites with a focus on SEO, fast loading times, and a
            smooth user experience, all contributing to online success through
            both performance and design.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
