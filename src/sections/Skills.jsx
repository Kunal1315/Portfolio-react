import React, { useState } from "react";
import SectionHeading from "../components/SectionHeading";
import { skills } from "../data";

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <SectionHeading title="Technical Skills" subtitle="Technologies and tools I use to build responsive websites." />
        <div className="skills-grid">
          {skills.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="pills">
                {group.items.map((skill) => <span className="pill" key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}