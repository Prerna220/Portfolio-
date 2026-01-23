import "./Work.css";

const projects = [
  {
    title: "MacOS-Inspired Web Desktop",
    desc: "A React-based web application that recreates a macOS-style desktop experience in the browser, featuring draggable and resizable windows, a dock-style launcher, and multiple interactive apps including GitHub projects, notes, resume viewer, Spotify, and a custom Terminal.",
    img: "../../public/expense .png",
    link: "https://mac-livid.vercel.app/",
  },
  {
    title: "SpendiFy",
    desc: "An expense tracking web app focused on clarity, goals, and meaningful financial insights.",
    img: "../../public/spendify .png",
    link: "#",
  },
  {
    title: "Telegram Task Bot",
    desc: "A smart Telegram bot that converts natural language messages into structured tasks.",
    img: "../../public/hehwefiwoe.png",
    link: "#",
  },
];

const Work = () => {
  return (
    <section className="work">
      <div className="work-header">
        <h2>
          CHECK MY WORK 
        </h2>
        <p>
         A curated selection of projects that reflect my approach to design and frontend development. Each project focuses on building clean, intuitive,
    and scalable interfaces while balancing aesthetics with real-world
    usability. From concept to execution, these works highlight my attention
    to detail, problem-solving mindset, and passion for creating meaningful
    digital experiences.
        </p>
      </div>

      <div className="work-grid">
        {projects.map((project, index) => (
          <div className="work-card" key={index}>
            <div className="work-img">
              <img src={project.img} alt={project.title} />
            </div>

            <div className="work-content">
              <h4>{project.title}</h4>
              <p>{project.desc}</p>
              <a href={project.link} className="work-btn">
                View project →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Work;
