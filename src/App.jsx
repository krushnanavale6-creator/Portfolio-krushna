import { Github, Linkedin, Mail, Download } from "lucide-react";
import { me } from "./data";

import useTheme from "./hooks/useTheme";
import useActive from "./hooks/useActive";
import { nav } from "./constants/nav";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import RequestFlow from "./components/RequestFlow";

export default function App() {
  const [theme, toggle] = useTheme();
  const active = useActive(nav.map((n) => n[0]));
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Navbar theme={theme} toggle={toggle} active={active} />
      <main id="top">
        <Hero/>
        <RequestFlow/>
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}