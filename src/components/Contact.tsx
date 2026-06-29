import { MdCopyright, MdEmail, MdLocationOn, MdAccessTime, MdSend } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-inner">
        <div className="contact-left">
          <div className="contact-small">CONTACT</div>
          <h1 className="contact-title">Let's work together</h1>
          <h3 className="contact-sub">Got a project in mind?</h3>
          <p className="contact-desc">
            Whether it's a startup MVP, a product revamp, or ongoing development — I'm open to opportunities. Let's build something great together.
          </p>

          <div className="contact-info-list">
            <div className="contact-info-item">
              <MdEmail className="contact-icon" />
              <a href="mailto:shekhorsaha058@gmail.com">shekhorsaha058@gmail.com</a>
            </div>
            <div className="contact-info-item">
              <MdLocationOn className="contact-icon" />
              <span>Dhaka, Bangladesh</span>
            </div>
            <div className="contact-info-item">
              <MdAccessTime className="contact-icon" />
              <span>Mon–Fri, 9AM–6PM (BST)</span>
            </div>
          </div>
        </div>

        <div className="contact-right">
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="contact-row">
              <input name="name" placeholder="Your name" className="input name" />
              <input name="email" placeholder="your@email.com" className="input email" />
            </div>
            <input name="subject" placeholder="What's this about?" className="input subject" />
            <textarea name="message" placeholder="Tell me about your project..." className="input message" rows={6}></textarea>

            <button type="submit" className="send-button">
              <MdSend className="send-icon" /> Send Message
            </button>
          </form>
        </div>
      </div>

      {/* <div className="contact-footer">
        <div>Designed and Developed by <span>Shekhor Chandra Saha</span></div>
        <div className="copyright"> <MdCopyright /> 2026</div>
      </div> */}
    </div>
  );
};

export default Contact;
