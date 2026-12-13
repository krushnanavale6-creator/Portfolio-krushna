import { useState } from "react";
import { flow } from "../data";

export default function RequestFlow() {
  const [sel, setSel] = useState("api");
  const n = (id) => flow.find((f) => f.id === id);
  const cur = n(sel);
  const edge = (a, b) => {
    const A = n(a), B = n(b), aw = A.w || 100, y1 = A.y + 28, y2 = B.y + 28;
    return `M${A.x + aw},${y1} C${A.x + aw + 30},${y1} ${B.x - 30},${y2} ${B.x},${y2}`;
  };
}