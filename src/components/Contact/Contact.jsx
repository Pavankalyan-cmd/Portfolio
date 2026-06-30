import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("Please fill in all fields.");
      return;
    }
    // Simulate API request
    setStatus("Sending...");
    setTimeout(() => {
      setStatus("Thank you! Your message has been sent successfully.");
      setFormData({ name: "", email: "", message: "" });
    }, 1200);
  };

  return (
    <div className="container-fluid mt-5" id="contact">
      <h1 className="project-title mx-4">Contact Me</h1>
      <div className="lines"></div>
      
      <div className="contact">
        <div className="contact1">
          <img
            src="/contact_glow.jpg"
            alt="Contact Illustration"
          />
        </div>
        <div className="contact2">
          <h2 className="contact-title text-white">Get in Touch</h2>
          <p className="contact-text">
            Have a project in mind, an opportunity, or just want to connect? Drop a message below and I will get back to you as soon as possible!
          </p>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input"
                placeholder="Your Name"
                required
              />
            </div>

            <div className="mb-3">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input"
                placeholder="Your Email"
                required
              />
            </div>

            <div className="mb-3">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="input"
                placeholder="Your Message"
                required
              ></textarea>
            </div>

            {status && (
              <p
                style={{
                  color: status.includes("success") ? "#00f2fe" : "#ff5858",
                  fontWeight: "600",
                  fontSize: "0.95rem",
                  marginTop: "0.5rem"
                }}
              >
                {status}
              </p>
            )}

            <button type="submit" className="btn3">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
