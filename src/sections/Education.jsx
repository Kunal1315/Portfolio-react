import React, { useState } from "react";
import { GraduationCap } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

export default function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="container narrow-container">
        <SectionHeading title="Education" />
        <article className="info-card">
          <div className="info-icon"><GraduationCap size={24} /></div>
          <div>
            <h3>BE — Computer Engineering</h3>
            <p className="accent-text">Maharashtra, India</p>
            <p>Currently pursuing · Second year</p>
          </div>
        </article>
      </div>
    </section>
  );
}