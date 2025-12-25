import "./Testimonial.css";

const testimonials = [
  {
    company: "Powersurge",
    text:
      "Untitled has been a lifesaver for our team — everything we need is right at our fingertips, and it helps us jump right into new design projects.",
    name: "Nikolas Gibbons",
    role: "Product Designer, Powersurge",
    avatar: "https://i.pravatar.cc/80?img=12"
  },
  {
    company: "Goodwell",
    text:
      "Untitled is our secret weapon for staying ahead of deadlines. It gives us everything we need to get started quickly.",
    name: "Ammar Foley",
    role: "UX Designer, Goodwell",
    avatar: "https://i.pravatar.cc/80?img=32"
  },
  {
    company: "Stack&Lab",
    text:
      "Our workflow has improved dramatically since we started using Untitled. It's easy to use and the resources are top-notch.",
    name: "Mathilde Lewis",
    role: "Project Lead, Stack&Lab",
    avatar: "https://i.pravatar.cc/80?img=47"
  },
  {
    company: "Railspeed",
    text:
      "We love Untitled! It's made the design process super streamlined.",
    name: "Marco Kelly",
    role: "UI Designer, Railspeed",
    avatar: "https://i.pravatar.cc/80?img=15"
  },
  {
    company: "Quixotic",
    text:
      "Untitled is hands down the best design library we've used. It has literally everything we need to get started.",
    name: "Florence Shaw",
    role: "Web Designer, Quixotic",
    avatar: "https://i.pravatar.cc/80?img=25"
  },
  {
    company: "Magnolia",
    text:
      "Untitled is an absolute game-changer for our projects. We can't imagine going back.",
    name: "Stefan Sears",
    role: "UI/UX Designer, Magnolia",
    avatar: "https://i.pravatar.cc/80?img=8"
  },
  {
    company: "Wildcrafted",
    text:
      "Starting projects used to feel daunting, but Untitled simplifies everything.",
    name: "Zaid Schwartz",
    role: "Founder, Wildcrafted",
    avatar: "https://i.pravatar.cc/80?img=19"
  },
  {
    company: "Solaris Energy",
    text:
      "With Untitled, we can focus more on design and less on setup work.",
    name: "Owen Garcia",
    role: "CTO, Solaris Energy",
    avatar: "https://i.pravatar.cc/80?img=58"
  },
  {
    company: "Ikigai Labs",
    text:
      "Untitled has been a real time-saver for us. It keeps us moving forward.",
    name: "Harriet Rojas",
    role: "Product Designer, Ikigai Labs",
    avatar: "https://i.pravatar.cc/80?img=44"
  }
];

const Testimonial = () => {
  return (
    <section className="testimonial-section">
      <h2 className="testimonial-title">Our Reviews</h2>
      <p className="testimonial-subtitle">
        Hear first-hand from our incredible community of customers.
      </p>

      <div className="testimonial-wrapper">
        <div className="testimonial-grid">
          {testimonials.map((item, index) => (
            <div className="testimonial-card" key={index}>
              <h4 className="company">{item.company}</h4>
              <p className="text">{item.text}</p>

              <div className="user">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="avatar"
                />
                <div>
                  <p className="name">{item.name}</p>
                  <p className="role">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* bottom fade / blur overlay */}
        <div className="fade-overlay" />
      </div>
    </section>
  );
};

export default Testimonial;
