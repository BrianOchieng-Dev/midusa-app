import './Contact.css';
import { FaFacebook, FaInstagram, FaEnvelope, FaPhoneAlt, FaLinkedin } from 'react-icons/fa';

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-info">
          <h2>Let’s Build Something Great</h2>
          <p>Got a project, collaboration, or just wanna say hi? Reach out - I’m open to new ideas and partnerships.</p>

          <div className="contact-details">
            <p><FaEnvelope />bochieng228@gmail.com</p>
            <p><FaPhoneAlt /> +254 112 478 220</p>
          </div>

          <div className="socials">
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedin /></a>
          </div>
        </div>

        <form  action="https://formspree.io/f/mwpwnelo"
  method="POST" className="contact-form">
          <input type="text" name=" name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message"  name="message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
