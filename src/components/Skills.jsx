import Section from "./Section";
import { skills } from "../data";

export default function Skills() {
  return (
    <Section id="skills" title="Skills" note="Levels are honest: Daily, Comfortable, or Learning.">
      <div className="skills">
        {skills.map((g) => (
          <div className="card" key={g.group}>
            <h3>{g.group}</h3>
            <ul className="sk">
              {g.items.map(([n, l]) => (
                <li key={n}>
                  <span>{n}</span>
                  <b className={"lv " + l.toLowerCase()}>{l}</b>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}