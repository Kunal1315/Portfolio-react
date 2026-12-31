import React, { useState } from "react";
import { Code2, Users, Globe, Lightbulb } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { highlights } from "../data";

const icons = { code: Code2, users: Users, globe: Globe, lightbulb: Lightbulb };

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <SectionHeading title="About Me" />
        <div className="about-grid">
          <div className="about-copy">
            <p>
              I’m Kunal Shirke, a full-stack developer and second-year Computer Engineering
              student from Maharashtra, India. I enjoy building modern websites and learning
              new technologies.
            </p>
            <p>
              I value curiosity, consistency, and learning by building. I’m interested in
              creating useful, responsive digital experiences and exploring where AI can help.
            </p>
            <div className="pills">
              <span className="pill pill-blue">Computer Engineering</span>
              <span className="pill pill-green">Maharashtra, India</span>
            </div>
          </div>
          <div className="highlight-grid">
            {highlights.map((item) => {
              const Icon = icons[item.icon];
              return (
                <article className="highlight-card" key={item.title}>
                  <div className="icon-tile"><Icon size={25} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}