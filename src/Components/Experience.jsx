import React, { useEffect, useRef } from "react";
import "./Experience.css";

const experienceData = [
  {
    year: "2019",
    title: "Graduated Bootcamp",
    location: "Miami, FL",
    desc: "Graduated after 6 months of studying. Immediately found a job as a front-end developer.",
    side: "left",
  },
  {
    year: "2019 - 2021",
    title: "Front-End Developer",
    location: "Orlando, FL",
    desc: "Worked as a front-end developer for 2 years. Also upskilled to full-stack.",
    side: "right",
  },
  {
    year: "2021 - Present",
    title: "Full-Stack Developer",
    location: "Houston, TX",
    desc: "Working as a freelance full-stack developer. Stack includes React, Next.js, TypeScript, MongoDB.",
    side: "left",
  },
];

const Experience = () => {
  const itemsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          } else {
            entry.target.classList.remove("show"); // 👈 works on scroll up too
          }
        });
      },
      { threshold: 0.3 }
    );

    itemsRef.current.forEach((el) => observer.observe(el));
  }, []);

  return (
    <section className="experience">
      <h2 className="experience-title">My Experience</h2>

      <div className="timeline">
        {experienceData.map((item, index) => (
          <div
            key={index}
            ref={(el) => (itemsRef.current[index] = el)}
            className={`timeline-item ${item.side}`}
          >
            <div className="content">
              <h3>{item.title}</h3>
              <span>{item.location}</span>
              <p>{item.desc}</p>
            </div>

            <div className="middle">
              <span className="dot"></span>
              <p className="year">{item.year}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
