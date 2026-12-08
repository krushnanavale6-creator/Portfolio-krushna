import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Download, Sun, Moon, ArrowUpRight } from "lucide-react";
import { me, flow, skills, projects, learning, journey, certs, achievements } from "./data";

const nav = [["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["journey", "Journey"], ["contact", "Contact"]];

function useTheme() {
  const [t, setT] = useState(() => localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  useEffect(() => { document.documentElement.dataset.theme = t; localStorage.setItem("theme", t); }, [t]);
  return [t, () => setT(t === "dark" ? "light" : "dark")];
}

function useActive(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, []);
  return active;
}

const Section = ({ id, title, note, children }) => (
  <section id={id} className="sec"><div className="wrap">
    <header className="sec-h"><h2>{title}</h2>{note && <p>{note}</p>}</header>{children}
  </div></section>
);

function Flow() {
  const [sel, setSel] = useState("api");
  const n = (id) => flow.find((f) => f.id === id);
  const cur = n(sel);
  const edge = (a, b) => {
    const A = n(a), B = n(b), aw = A.w || 100, y1 = A.y + 28, y2 = B.y + 28;
    return `M${A.x + aw},${y1} C${A.x + aw + 30},${y1} ${B.x - 30},${y2} ${B.x},${y2}`;
  };
  return (
    <figure className="flow" aria-label="Request path through my main project">
      <svg viewBox="0 0 560 290" role="group">
        {[["client", "proxy"], ["proxy", "api"], ["api", "db"], ["api", "store"]].map(([a, b]) => (
          <path key={a + b} d={edge(a, b)} className="edge" />
        ))}
        {flow.map((f) => (
          <g key={f.id} className={"node" + (sel === f.id ? " on" : "")} tabIndex={0} role="button" aria-pressed={sel === f.id}
            onClick={() => setSel(f.id)} onMouseEnter={() => setSel(f.id)} onKeyDown={(e) => e.key === "Enter" && setSel(f.id)}>
            <rect x={f.x} y={f.y} width={f.w || 100} height="56" rx="10" />
            <text x={f.x + (f.w || 100) / 2} y={f.y + 33} textAnchor="middle">{f.label}</text>
          </g>
        ))}
      </svg>
      <figcaption><strong>{cur.title}</strong><span>{cur.text}</span></figcaption>
    </figure>
  );
}

function Projects() {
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

const Timeline = ({ title, items }) => (
  <div>
    <h3 className="sub">{title}</h3>
    <ol className="tl">{items.map((i) => (
      <li key={i.title + i.when}><span className="muted">{i.when}</span><strong>{i.title}</strong><em>{i.org}</em>
        <ul>{i.points.map((p) => <li key={p}>{p}</li>)}</ul></li>
    ))}</ol>
  </div>
);

export default function App() {
  const [theme, toggle] = useTheme();
  const active = useActive(nav.map((n) => n[0]));
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <header className="top"><div className="wrap bar">
        <a href="#top" className="brand">{me.name}<i>.dev</i></a>
        <nav aria-label="Primary">{nav.map(([id, l]) => <a key={id} href={"#" + id} className={active === id ? "on" : ""}>{l}</a>)}</nav>
        <div className="bar-r">
          <button className="icon" onClick={toggle} aria-label="Toggle theme">{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
          <a className="btn small" href={me.resume} target="_blank" rel="noreferrer">Resume</a>
        </div>
      </div></header>

      <main id="top">
        <section className="hero"><div className="wrap hero-g">
          <div>
            <p className="status"><span className="dot" />{me.status}</p>
            <h1>{me.name}<br /><span>{me.role}</span></h1>
            <p className="lead">{me.headline}</p>
            <p className="muted intro">{me.intro}</p>
            <div className="cta">
              <a className="btn" href="#projects">See my projects</a>
              <a className="btn ghost" href={me.resume} download><Download size={16} /> Download resume</a>
            </div>
            <div className="soc">
              <a href={me.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={20} /></a>
              <a href={me.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={20} /></a>
              <a href={"mailto:" + me.email} aria-label="Email"><Mail size={20} /></a>
            </div>
          </div>
          <div><p className="muted cap">How a request travels through my main project. Tap a node.</p><Flow /></div>
        </div></section>

        <Section id="about" title="About">
          <div className="about">
            <div>{me.about.map((t) => <p key={t}>{t}</p>)}</div>
            <dl className="facts">{me.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </Section>

        <Section id="skills" title="Skills" note="Levels are honest: Daily, Comfortable, or Learning.">
          <div className="skills">{skills.map((g) => (
            <div className="card" key={g.group}><h3>{g.group}</h3>
              <ul className="sk">{g.items.map(([n, l]) => <li key={n}><span>{n}</span><b className={"lv " + l.toLowerCase()}>{l}</b></li>)}</ul></div>
          ))}</div>
        </Section>

        <Projects />

        <Section id="journey" title="Journey" note="Experience, education and what I am learning now.">
          <div className="two">
            <Timeline title="Experience" items={journey.experience} />
            <Timeline title="Education" items={journey.education} />
          </div>
          <div className="card now"><h3>Learning now</h3><p>{learning.now}</p>
            <div className="tags">{learning.next.map((n) => <span key={n}>Next: {n}</span>)}</div></div>
          <div className="two lists">
            <div><h3 className="sub">Certifications</h3><ul className="plain">{certs.map((c) => <li key={c.name}>{c.link ? <a href={c.link} target="_blank" rel="noreferrer">{c.name}</a> : c.name}<span className="muted"> {c.by}</span></li>)}</ul></div>
            <div><h3 className="sub">Achievements</h3><ul className="plain">{achievements.map((a) => <li key={a}>{a}</li>)}</ul></div>
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <p className="lead">I am looking for internships and junior backend or full-stack roles. The fastest way to reach me is email.</p>
          <a className="big-mail" href={"mailto:" + me.email}>{me.email}</a>
          <div className="cta"><a className="btn" href={me.resume} target="_blank" rel="noreferrer">View resume</a>
            <a className="btn ghost" href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn ghost" href={me.github} target="_blank" rel="noreferrer">GitHub</a></div>
        </Section>
      </main>
      <footer><div className="wrap muted">{new Date().getFullYear()} {me.name}. Built with React and Vite.</div></footer>
    </>
  );
}
