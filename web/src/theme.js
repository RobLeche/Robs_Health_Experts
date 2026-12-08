import { useEffect, useState } from "react";

const KEY = "rhe-theme";
const media = () => window.matchMedia("(prefers-color-scheme: dark)");

function apply(pref) {
  const dark = pref === "dark" || (pref === "auto" && media().matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

// "auto" follows the system setting and keeps following it while the page is open.
export function useTheme() {
  const [pref, setPref] = useState(() => {
    try {
      return localStorage.getItem(KEY) || "auto";
    } catch {
      return "auto";
    }
  });

  useEffect(() => {
    apply(pref);
    try {
      localStorage.setItem(KEY, pref);
    } catch {
      /* private mode: the choice lasts for this visit only */
    }
    if (pref !== "auto") return undefined;
    const mq = media();
    const onChange = () => apply("auto");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [pref]);

  return [pref, setPref];
}
