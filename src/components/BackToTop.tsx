import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import "./BackToTop.css";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 400);

    update();
    window.addEventListener("scroll", update, { passive: true });

    return () => window.removeEventListener("scroll", update);
  }, []);

  function returnToTop() {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document.querySelector<HTMLElement>(".brand-link")
      ?.focus({ preventScroll: true });

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth"
    });
  }

  if (!visible) return null;

  return (
    <button
      type="button"
      className="back-to-top"
      aria-label="Back to top of page"
      title="Back to top"
      onClick={returnToTop}
    >
      <ArrowUp aria-hidden="true" size={19} />
      <span>Top</span>
    </button>
  );
}