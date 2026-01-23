import React from "react";
import "./Contact.css";
import Profile from "../assets/profile.jpeg";
const Contact = () => {
  return (
    <div className="bg-contact">
      <section className="contact">
        <div className="contact-wrapper">

          {/* LEFT SIDE */}
          <div className="contact-left">
            <h1>
              Contact us to see <br />
              if we are Good <br />
              <span>Fit</span>
            </h1>

            <p className="contact-subtext">
              We also like to choose who we work with, to make sure it’s
              beneficial for both parties :)
            </p>

            <div className="contact-card">
              <h4 className="schedule-title">
                <span>Schedule</span> a call
              </h4>

              <p>If you prefer to meet first, pick an available time below.</p>

              <button className="call-btn">
                <img
                  src={Profile} 
                  alt="profile"
                  className="call-avatar"
                />
                Book a 15-min free call
              </button>

              <div className="divider" />

              <p className="email-label">
                or <span>send an e-mail</span>
              </p>

              <p className="email">prernasalian.work@yahoo.com</p>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="contact-form">
            <form>
              <label>Name</label>
              <input type="text" placeholder="Jane Smith" />

              <label>Email</label>
              <input type="email" placeholder="email@email.com" />

              <label>What stage are you at with your Project?</label>
              <select>
                <option>Select</option>
                <option>Idea</option>
                <option>MVP</option>
                <option>Scaling</option>
              </select>

              <label>How did you find us?</label>
              <select>
                <option>Select</option>
                <option>Google</option>
                <option>LinkedIn</option>
                <option>Referral</option>
              </select>

              <label>What can we help you with?</label>
              <textarea placeholder="Tell us about your project…" />

              <button type="submit" className="submit-btn">
                Send message
              </button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Contact;
