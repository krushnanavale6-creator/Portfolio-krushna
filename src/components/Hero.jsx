import { Github, Linkedin, Mail, Download } from "lucide-react";
import ProfileImage from "./ProfileImage";
import RequestFlow from "./RequestFlow";
import { me } from "../data";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-g">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap", marginBottom: 20 }}>
            <ProfileImage name={me.name} size={120} />
            <p className="status" style={{ margin: 0 }}>
              <span className="dot" />{me.status}
            </p>
          </div>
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
        <div>
          <p className="muted cap">How a request travels through my main project. Tap a node.</p>
          <RequestFlow />
        </div>
      </div>
    </section>
  );
}