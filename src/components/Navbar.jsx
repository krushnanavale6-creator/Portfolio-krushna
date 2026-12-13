import { Sun, Moon } from "lucide-react";
import { nav } from "../constants/nav";
import { me } from "../data";

export default function Navbar({ theme, toggle, active }) {
  return (
    <header className="top">
      <div className="wrap bar">
        <a href="#top" className="brand">{me.name}<i>.dev</i></a>
        <nav aria-label="Primary">
          {nav.map(([id, l]) => (
            <a key={id} href={"#" + id} className={active === id ? "on" : ""}>{l}</a>
          ))}
        </nav>
        <div className="bar-r">
          <button className="icon" onClick={toggle} aria-label="Toggle theme">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a className="btn small" href={me.resume} target="_blank" rel="noreferrer">Resume</a>
        </div>
      </div>
    </header>
  );
}