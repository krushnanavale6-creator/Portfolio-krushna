import Section from "./Section";
import { me } from "../data";

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="lead">
        I am looking for internships and junior backend or full-stack roles. The fastest way to reach me is email.
      </p>
      <a className="big-mail" href={"mailto:" + me.email}>{me.email}</a>
      <div className="cta">
        <a className="btn" href={me.resume} target="_blank" rel="noreferrer">View resume</a>
        <a className="btn ghost" href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="btn ghost" href={me.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </Section>
  );
}