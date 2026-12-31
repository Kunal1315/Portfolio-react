import React, { useState } from "react";
import { BriefcaseBusiness } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

export default function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container narrow-container">
        <SectionHeading title="Experience & Volunteering" />
        <article className="info-card">
          <div className="info-icon"><BriefcaseBusiness size={23} /></div>
          <div>
            <h3>InAmigos Foundation</h3>
            <p className="accent-text">Internship</p>
            <p>Completed assigned learning activities and practical tasks as part of the internship.</p>
          </div>
        </article>
      </div>
    </section>
  );
}