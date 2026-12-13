import { me } from "../data";

export default function Footer() {
  return (
    <footer>
      <div className="wrap muted">
        {new Date().getFullYear()} {me.name}. Built with React and Vite.
      </div>
    </footer>
  );
}
