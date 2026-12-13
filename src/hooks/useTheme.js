import { useEffect, useState } from "react";

export default function useTheme() {
  const [t, setT] = useState(
    () => localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  );
  useEffect(() => {
    document.documentElement.dataset.theme = t;
    localStorage.setItem("theme", t);
  }, [t]);
  return [t, () => setT(t === "dark" ? "light" : "dark")];
}