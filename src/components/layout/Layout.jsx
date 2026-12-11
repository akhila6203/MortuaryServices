import { useLayoutEffect, useRef, useState } from "react";
import { Outlet } from "react-router-dom";
import TopBar from "./TopBar.jsx";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import FloatingActions from "./FloatingActions.jsx";
import ScrollToTop from "./ScrollToTop.jsx";
import useScrollingDown from "../../hooks/useScrollDirection.js";

export default function Layout() {
  const scrollingDown = useScrollingDown();
  const topRef = useRef(null);
  const [topH, setTopH] = useState(44);

  // measure the top bar so we know how far to slide it out of view
  useLayoutEffect(() => {
    const measure = () => topRef.current && setTopH(topRef.current.offsetHeight);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      {/* Sticky wrapper. Scrolling DOWN: its `top` becomes negative, so the contact bar
          slides away and only the main menu stays. Scrolling UP: top = 0, contact bar returns.
          (Changing `top` does not change the page height, so there is no jumping.) */}
      <div
        className="sticky z-50 transition-[top] duration-300"
        style={{ top: scrollingDown ? -topH : 0 }}
      >
        <div ref={topRef}>
          <TopBar />
        </div>
        <Header />
      </div>
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
