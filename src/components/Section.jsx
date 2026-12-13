export default function Section({ id, title, note, children }) {
  return (
    <section id={id} className="sec">
      <div className="wrap">
        <header className="sec-h">
          <h2>{title}</h2>
          {note && <p>{note}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}