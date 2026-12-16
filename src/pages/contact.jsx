
import React from "react";

function Contact() {
  return (
    <section className="simple-page">
      <h1>Contact Us</h1>

      <form className="contact-form">

        <input
          type="text"
          placeholder="Your Name"
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          required
        />

        <textarea
          placeholder="Your Message"
          required
        />

        <button type="submit">
          Send Message
        </button>

      </form>

    </section>
  );
}

export default Contact;
