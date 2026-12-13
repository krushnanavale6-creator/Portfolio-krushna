import React from 'react';

const Timeline = ({ title, items }) => (
  <div>
    <h3 className="sub">{title}</h3>
    <ol className="tl">{items.map((i) => (
      <li key={i.title + i.when}><span className="muted">{i.when}</span><strong>{i.title}</strong><em>{i.org}</em>
        <ul>{i.points.map((p) => <li key={p}>{p}</li>)}</ul></li>
    ))}</ol>
  </div>
);

export default Timeline;
