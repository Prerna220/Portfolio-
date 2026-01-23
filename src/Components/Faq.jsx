import React, { useState } from "react";
import "./Faq.css";
import Profile from '../assets/profile.jpeg';
const faqs = [
  {
    question: "What kind of projects do you work on?",
    answer:
      "I primarily work on frontend-focused web applications such as dashboards, internal tools, landing pages, and user-facing products. My projects involve building scalable React components, responsive layouts, and clean UI architectures, often in collaboration with designers and backend teams to deliver reliable, production-ready interfaces."
  },
  {
    question: "How do you approach a new frontend project?",
    answer:
      "I begin by understanding the product requirements, target users, and business goals. I then break the UI into reusable components, plan the architecture, and align closely with designs and APIs before development."
  },
  {
    question: "What is your typical frontend development workflow?",
    answer:
      "My workflow includes requirement analysis, component planning, development with clean and reusable code, responsive testing, performance optimization, and final QA before delivery."
  },
  {
    question: "Can you implement the designs / develop a product?",
    answer:
      "Absolutely. I can convert Figma, Adobe XD, or Framer designs into responsive and high-performance websites using modern frontend technologies."
  },
  {
    question: "Can you help us improve existing product?",
    answer:
      "Yes. I can improve UI/UX, performance, responsiveness, accessibility, and refactor frontend code for better scalability."
  },
  {
    question: "How do you handle responsiveness across devices and browsers?",
    answer:
      "I use mobile-first design principles, flexible layouts, and thorough cross-browser testing to ensure consistent behavior across different screen sizes and devices."
  },
  {
    question: "How do you ensure performance and optimization in frontend applications?",
    answer:
      "I optimize performance by minimizing unnecessary re-renders, using efficient component structures, lazy loading where applicable, and writing clean, optimized CSS and JavaScript."
  },
  {
    question: "Where can I see your work?",
    answer:
      "You can explore my portfolio website, live project demos, and GitHub profile to see real-world examples of my work."
  }
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="faq-section">
      <div className="faq-wrapper">
        {/* LEFT */}
        <div className="faq-left">
          <h2 className="faq-title">
            FAQ <span className="muted">aka</span> Frequently <br />
            asked Questions
          </h2>

          <div className="faq-helper">
            <img
              src={Profile}
              alt="profile"
              className="faq-avatar"
            />

            <h4 className="faq-helper-title">
              still have a question?
            </h4>

            <p className="faq-helper-desc">
              Contact us! We respond as soon as possible. In most cases
              even within an hour. No joke.
            </p>

            <div className="faq-buttons">
              <button className="pill-btn">
                Book a call
              </button>
              <button className="pill-btn outline">
                prernasalian.work@yahoo.com
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        
        <div className="faq-right">
          {faqs.map((item, i) => (
            <div
              key={i}
              className={`faq-item ${openIndex === i ? "open" : ""}`}
              onClick={() =>
                setOpenIndex(openIndex === i ? null : i)
              }
            >
              <div className="faq-question">
                <span className="plus">
                  {openIndex === i ? "−" : "+"}
                </span>
                <span>{item.question}</span>
              </div>

              {openIndex === i && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        </div>
      
    </section>
  );
};

export default Faq;
