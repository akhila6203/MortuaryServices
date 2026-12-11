import { useEffect, useState } from "react";

// Returns true when the visitor is scrolling DOWN the page (and is past the top area).
// Scrolling back UP (or being at the top) returns false.
export default function useScrollingDown(offset = 80) {
  const [down, setDown] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      if (y <= offset) setDown(false);
      else if (y > last + 6) setDown(true);
      else if (y < last - 6) setDown(false);
      last = y;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);
  return down;
}
