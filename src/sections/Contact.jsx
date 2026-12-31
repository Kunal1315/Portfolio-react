import React, { useState } from "react";
import { Mail, Linkedin, MapPin, Send, HeartHandshake } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const EMAIL = "shirkekunal2007@gmail.com";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "Project Inquiry", message: "" });
  const [error, setError] = useState("");

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setError("Please fill in all fields before opening your email draft.");
      return;
    }
    setError("");
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <SectionHeading title="Get In Touch" subtitle="I’m interested in learning opportunities, collaborative projects, and professional connections." />
        <div className="contact-grid">
          <div className="contact-side">
            <a className="contact-item" href={`mailto:${EMAIL}`}>
              <span className="contact-icon"><Mail /></span>
              <span><strong>Email</strong><small>{EMAIL}</small></span>
            </a>
            <a className="contact-item" href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
              <span className="contact-icon"><Linkedin /></span>
              <span><strong>LinkedIn</strong><small>Kunal Shirke</small></span>
            </a>
            <div className="contact-item">
              <span className="contact-icon"><MapPin /></span>
              <span><strong>Location</strong><small>Maharashtra, India</small></span>
            </div>
            <div className="collab-card">
              <div className="collab-icon"><HeartHandshake size={23} /></div>
              <h3>Let’s Collaborate</h3>
              <p>I’d love to hear about web development projects and opportunities to learn.</p>
            </div>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <p className="form-note">This form opens a draft in your email app. Nothing is sent until you send it there.</p>
            <div className="form-row">
              <label>Your Name *
                <input name="name" value={form.name} onChange={update} placeholder="John Doe" />
              </label>
              <label>Your Email *
                <input name="email" type="email" value={form.email} onChange={update} placeholder="john@example.com" />
              </label>
            </div>
            <label>Subject *
              <input name="subject" value={form.subject} onChange={update} placeholder="Project Inquiry" />
            </label>
            <label>Message *
              <textarea name="message" value={form.message} onChange={update} placeholder="Tell me about your project..." rows="6" />
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button-primary submit-button" type="submit"><Send size={18} /> Open Email Draft</button>
          </form>
        </div>
      </div>
    </section>
  );
}