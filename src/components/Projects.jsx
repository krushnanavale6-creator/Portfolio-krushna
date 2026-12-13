
import { useState } from "react";
import { Github, ArrowUpRight } from "lucide-react";
import Section from "./Section";
import { projects } from "../data";

export default function Projects() {
  const cats = ["All", ...new Set(projects.map((p) => p.category))];
  const [cat, setCat] = useState("All");
  return (
    <Section id="projects" title="Projects" note="Real code, real repos. Filter by area.">
      <div className="chips" role="tablist">
        {cats.map((c) => <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "chip on" : "chip"} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="projects">
        {projects.filter((p) => cat === "All" || p.category === cat).map((p) => (
          <article className="card project" key={p.title}>
            <div className="p-top"><span className="muted">{p.category}</span><span className={"badge " + (p.status === "In progress" ? "wip" : "")}>{p.status}</span></div>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <ul>{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            <div className="tags">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
            <div className="p-links">
              {p.github && <a href={p.github} target="_blank" rel="noreferrer"><Github size={16} /> Code</a>}
              {p.demo && <a href={p.demo} target="_blank" rel="noreferrer"><ArrowUpRight size={16} /> Live demo</a>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}