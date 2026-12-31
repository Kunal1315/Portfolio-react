import React, { useState } from "react";
import { Utensils, Watch, ShoppingCart, HeartHandshake, ExternalLink, Github } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data";

const icons = { utensils: Utensils, watch: Watch, "shopping-cart": ShoppingCart, "heart-handshake": HeartHandshake };
const filters = ["All Projects", "Storefronts", "Community"];

export default function Projects() {
  const [filter, setFilter] = useState("All Projects");
  const visible = filter === "All Projects" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <SectionHeading title="Featured Projects" subtitle="Websites I’ve built for shopping, food ordering, and community awareness." />
        <div className="filter-row" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button key={item} className={`filter-button ${filter === item ? "selected" : ""}`} onClick={() => setFilter(item)}>
              {item}
            </button>
          ))}
        </div>
        <div className="projects-grid">
          {visible.map((project) => {
            const Icon = icons[project.icon];
            return (
              <article className="project-card" key={project.title}>
                <div className="project-art"><Icon size={38} strokeWidth={1.9} /></div>
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-row">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                  {(project.demo || project.code) && (
                    <div className="project-links">
                      {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live Demo <ExternalLink size={15} /></a>}
                      {project.code && <a href={project.code} target="_blank" rel="noreferrer">Source Code <Github size={15} /></a>}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}