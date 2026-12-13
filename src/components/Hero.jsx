import { Github, Linkedin, Mail, Download } from "lucide-react";
import ProfileImage from "./ProfileImage";
import RequestFlow from "./RequestFlow";
import { me } from "../data";

export default function Hero() {
  return (
    <section className="pb-14 pt-10 md:pt-16">
      <div className="mx-auto max-w-[1120px] px-6">
        {/* Row 1: text on the left, big photo on the right */}
        <div className="grid items-center gap-10 md:grid-cols-[1.15fr_.85fr]">
          <div className="order-2 md:order-1">
            {me.status && (
              <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm">
                <span className="dot" />
                {me.status}
              </p>
            )}

            <h1 className="mt-6 text-balance text-[clamp(40px,6vw,76px)] font-extrabold leading-[1.02]">
              {me.name}
            </h1>
            <p className="mt-3 font-display text-[clamp(20px,2.6vw,30px)] font-bold text-accent">
              {me.role}
            </p>

            <p className="mt-6 max-w-[30em] text-[clamp(18px,2vw,22px)] font-medium">{me.headline}</p>
            <p className="mt-2 max-w-[34em] text-muted">{me.intro}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a className="btn" href="#projects">See my projects</a>
              <a className="btn ghost" href={me.resume} download>
                <Download size={16} /> Download resume
              </a>
            </div>

            <div className="mt-7 flex gap-[18px] text-muted">
              <a className="hover:text-accent" href={me.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={20} /></a>
              <a className="hover:text-accent" href={me.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={20} /></a>
              <a className="hover:text-accent" href={"mailto:" + me.email} aria-label="Email"><Mail size={20} /></a>
            </div>
          </div>

          {/* Photo: first on phones, right side on desktop */}
          <div className="order-1 flex justify-center md:order-2 md:justify-end">
            <ProfileImage name={me.name} size={340} />
          </div>
        </div>

        {/* Row 2: diagram, full width */}
        <div className="mt-16">
          <p className="mb-2.5 text-sm text-muted">How a request travels through my main project. Tap a node.</p>
          <RequestFlow />
        </div>
      </div>
    </section>
  );
}