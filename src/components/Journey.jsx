import Section from "./Section";
import Timeline from "./Timeline";
import { journey, learning, certs, achievements } from "../data";

export default function Journey() {
  return (
    <Section id="journey" title="Journey" note="Experience, education and what I am learning now.">
      <div className="two">
        <Timeline title="Experience" items={journey.experience} />
        <Timeline title="Education" items={journey.education} />
      </div>

      <div className="card now">
        <h3>Learning now</h3>
        <p>{learning.now}</p>
        <div className="tags">
          {learning.next.map((n) => <span key={n}>Next: {n}</span>)}
        </div>
      </div>

      <div className="two lists">
        <div>
          <h3 className="sub">Certifications</h3>
          <ul className="plain">
            {certs.map((c) => (
              <li key={c.name}>
                {c.link ? <a href={c.link} target="_blank" rel="noreferrer">{c.name}</a> : c.name}
                <span className="muted"> {c.by}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="sub">Achievements</h3>
          <ul className="plain">
            {achievements.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </div>
      </div>
    </Section>
  );
}