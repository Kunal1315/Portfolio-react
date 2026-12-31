import React, { useState } from "react";
import { ArrowDown, ArrowUpRight, Linkedin, Mail } from "lucide-react";

export default function Home() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="hero section" id="home">
      <div className="container hero-content">
        <p className="eyebrow">Hello, I’m Kunal Shirke</p>
        <h1>Full-Stack Developer</h1>
        <p className="hero-subtitle">
          Second-year Computer Engineering student building responsive<br className="desktop-break" />
          websites and exploring AI-powered solutions.
        </p>
        <div className="hero-actions">
          <button className="button button-primary" onClick={() => scrollTo("projects")}>
            View My Work <ArrowUpRight size={18} />
          </button>
          <button className="button button-secondary" onClick={() => scrollTo("contact")}>Get In Touch</button>
        </div>
        <div className="social-links">
          <a className="social-button" href="https://www.linkedin.com/in/kunal-shirke-502b02420/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
          <a className="social-button" href="mailto:shirkekunal2007@gmail.com" aria-label="Email"><Mail /></a>
        </div>
        <button className="scroll-cue" onClick={() => scrollTo("about")} aria-label="Scroll to About"><ArrowDown /></button>
      </div>
    </section>
  );
}