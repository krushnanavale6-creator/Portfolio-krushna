import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { nav } from "../constants/nav";
import { me } from "../data";

const socials = [
  { label: "GitHub", href: me.github, icon: Github },
  { label: "LinkedIn", href: me.linkedin, icon: Linkedin },
  { label: "Email", href: "mailto:" + me.email, icon: Mail },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1120px] px-6 py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Column 1: who you are */}
          <div>
            <a href="#top" className="font-display text-xl font-extrabold tracking-tight">
              {me.name}<i className="not-italic text-accent">.dev</i>
            </a>
            <p className="mt-3 max-w-xs text-sm text-muted">{me.headline}</p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3 py-1 text-sm">
              <span className="size-2 rounded-full bg-accent" />
              {me.status}
            </p>
          </div>

          {/* Column 2: page links */}
          <nav aria-label="Footer">
            <h3 className="mb-3 text-base font-semibold">Explore</h3>
            <ul className="grid gap-2 text-sm text-muted">
              {nav.map(([id, label]) => (
                <li key={id}>
                  <a href={"#" + id} className="transition-colors hover:text-accent">{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: contact */}
          <div>
            <h3 className="mb-3 text-base font-semibold">Get in touch</h3>
            <a
              href={"mailto:" + me.email}
              className="break-all text-sm text-muted underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {me.email}
            </a>
            <div className="mt-4 flex gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted">
          <p>{new Date().getFullYear()} {me.name}. Built with React, Vite and Tailwind CSS.</p>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
