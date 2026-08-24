import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="page">
      <div className="page-header">
        <p className="eyebrow">GET IN TOUCH</p>
        <h1>Contact Me</h1>
        <p>
          Feel free to send me a message using the form below.
        </p>
      </div>

      <div className="contact-grid">
        <div className="card">
          <h2>Contact Information</h2>

          <div className="contact-item">
            <strong>Email</strong>
            <p>angelallenasas@gmail.com</p>
          </div>

          <div className="contact-item">
            <strong>Location</strong>
            <p>Philippines</p>
          </div>

          <div className="contact-item">
            <strong>GitHub</strong>
            <p>github.com/petitay129-sys</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            placeholder="Your name"
            required
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="your@email.com"
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            rows="6"
            placeholder="Write your message..."
            required
          />

          <button type="submit" className="button primary">
            Send Message
          </button>

          {submitted && (
            <p className="success-message">
              Thank you! Your message has been received.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}