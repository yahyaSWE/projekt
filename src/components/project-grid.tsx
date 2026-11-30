"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { categories, categoryTones, profile, projects } from "@/data/projects";
import { ProjectVisual } from "./project-visual";

export function ProjectGrid() {
  const [category, setCategory] =
    useState<(typeof categories)[number]>("Alla projekt");
  const [query, setQuery] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);
  const filtered = projects.filter(
    (p) =>
      (category === "Alla projekt" || p.category === category) &&
      `${p.name} ${p.summary} ${p.description} ${p.tags.join(" ")}`
        .toLocaleLowerCase("sv")
        .includes(query.toLocaleLowerCase("sv").trim()),
  );
  return (
    <section
      id="projekt"
      className="projects-section container"
      aria-labelledby="projects-heading"
    >
      <div className="section-heading">
        <h1 id="projects-heading">
          Idéer som blivit verklighet<span className="accent-text">.</span>
        </h1>
      </div>
      <div className="project-controls">
        <div className="filter-list" aria-label="Filtrera projekt">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              data-tone={c === "Alla projekt" ? undefined : categoryTones[c]}
              className={
                category === c ? "filter-button selected" : "filter-button"
              }
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
              {c === "Alla projekt" && <span>{projects.length}</span>}
            </button>
          ))}
        </div>
        <div className="project-search">
          <Search size={16} />
          <input
            ref={searchInput}
            aria-label="Sök bland projekten"
            placeholder="Sök projekt"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                searchInput.current?.focus();
              }}
              aria-label="Rensa sökningen"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>
      <span className="sr-only" role="status" aria-live="polite">
        {filtered.length} projekt visas
      </span>
      <div className="project-grid">
        {filtered.map((project, index) => (
          <article
            key={project.slug}
            data-tone={categoryTones[project.category]}
            className={`project-card ${index === 0 && category === "Alla projekt" && !query ? "featured-card" : ""}`}
          >
            <div className="project-card-media">
              <ProjectVisual project={project} />
              <span className="project-hover-arrow" aria-hidden="true">
                <ArrowUpRight size={22} />
              </span>
            </div>
            <div className="project-card-info">
              <div className="project-meta">
                <span className="project-category">{project.category}</span>
                {project.result && (
                  <span className="result-tag">0 → 3 mkr</span>
                )}
              </div>
              <h2 className="project-card-title">
                <Link
                  className="project-card-link"
                  href={`/projekt/${project.slug}/`}
                >
                  {project.name}
                  <ArrowUpRight size={21} aria-hidden="true" />
                </Link>
              </h2>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="empty-state">
          <Search size={28} />
          <h3>Inga projekt matchade sökningen.</h3>
          <p>Prova ett annat ord eller visa alla projekt.</p>
          <button
            className="button button-dark"
            onClick={() => {
              setQuery("");
              setCategory("Alla projekt");
              searchInput.current?.focus();
            }}
          >
            Visa alla projekt <ArrowUpRight size={16} />
          </button>
        </div>
      )}
      <div className="projects-bottom">
        <span>Från en första idé till en fungerande produkt.</span>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          Hitta mig på LinkedIn <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}
