import "./Process.css";

const Process = () => {
  return (
    <section className="process-section">
      <div className="process-container">

        {/* LEFT */}
        <div className="process-left">
          <h2>
            My process <br />
            from concept <br />
            to launch
          </h2>
        </div>

        {/* RIGHT */}
        <div className="process-right">
          <div className="process-step">
            <span>01</span>
            <h3>Discover</h3>
            <p>Researching the problem, business goals, and user needs.</p>
          </div>

          <div className="process-step">
            <span>02</span>
            <h3>Define</h3>
            <p>Translating insights into structure, flows, and strategy.</p>
          </div>

          <div className="process-step">
            <span>03</span>
            <h3>Design</h3>
            <p>Designing wireframes, UI, and interactive prototypes.</p>
          </div>

          <div className="process-step">
            <span>04</span>
            <h3>Develop</h3>
            <p>Developing responsive and scalable solutions.</p>
          </div>

          <div className="process-step">
            <span>05</span>
            <h3>Launch</h3>
            <p>Testing, deployment, and final delivery.</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Process;
