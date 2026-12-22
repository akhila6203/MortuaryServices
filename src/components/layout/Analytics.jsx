import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function Analytics() {
  const { pathname } = useLocation();

  useEffect(() => {
    // wait one tick so the new page has set its title
    const timer = setTimeout(() => {
      window.gtag?.("event", "page_view", {
        page_title: document.title,
        page_location: window.location.href,
      });
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}