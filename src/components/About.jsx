import Section from "./Section";
import { me } from "../data";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="about">
        <div>{me.about.map((t) => <p key={t}>{t}</p>)}</div>
        <dl className="facts">
          {me.facts.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>
    </Section>
  );
}