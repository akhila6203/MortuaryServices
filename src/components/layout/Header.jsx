import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, MapPin, ChevronDown, ChevronRight } from "lucide-react";
import logo from "../../assets/logo/logo.png";
import { NAV_LINKS, SITE, formatPhone, telLink } from "../../data/site.js";

export default function Header() {
  const [open, setOpen] = useState(false); // mobile / tablet drawer
  const [mobileServices, setMobileServices] = useState(false);
  const [dropdown, setDropdown] = useState(false); // desktop services dropdown
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // close menus when page changes
  useEffect(() => {
    setOpen(false);
    setDropdown(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // drawer open: lock page scroll, Esc closes
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkClass = ({ isActive }) =>
    `relative inline-flex items-center gap-1 py-2 text-base font-semibold transition-colors ${
      isActive ? "text-brand-500" : "text-navy-800 hover:text-brand-500"
    } after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:bg-brand-500 after:transition-all ${
      isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
    }`;

  // compact Call Now button (same look on mobile, tablet and desktop)
  const callBtn =
    "inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand-500 px-5 text-base font-semibold leading-none text-white transition-colors hover:bg-brand-600";

  return (
    <header className={`bg-white transition-shadow ${scrolled ? "shadow-lg shadow-navy-900/10" : "shadow-sm"}`}>
      <div className="container-x flex h-[62px] items-center justify-between gap-4 sm:h-[66px] xl:h-[72px]">
        {/* Logo - left */}
        <Link to="/" aria-label="MortuaryServices home" className="shrink-0">
          <img src={logo} alt="MortuaryServices" className="h-9 w-auto sm:h-10 xl:h-12" />
        </Link>

        {/* Menu - right (desktop, 1024px and up) */}
        <div className="hidden items-center lg:flex">
          <nav aria-label="Main menu">
            <ul className="flex items-center gap-5 xl:gap-8">
              {NAV_LINKS.map((item) =>
                item.children ? (
                  <li
                    key={item.to}
                    className="relative"
                    onMouseEnter={() => setDropdown(true)}
                    onMouseLeave={() => setDropdown(false)}
                    onFocus={() => setDropdown(true)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) setDropdown(false);
                    }}
                  >
                    {/* Click "Services" = all services page; hover = list of every service */}
                    <NavLink to={item.to} className={linkClass}>
                      {item.label}
                      <ChevronDown size={18} className={`transition-transform ${dropdown ? "rotate-180" : ""}`} />
                    </NavLink>
                    <div className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2 ${dropdown ? "block" : "hidden"}`}>
                      <ul className="grid w-[640px] grid-cols-2 gap-1 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl shadow-navy-900/15 xl:w-[700px]">
                        {item.children.map(({ label, to, icon: Icon }) => (
                          <li key={to}>
                            <Link
                              to={to}
                              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-base font-medium text-navy-800 transition-colors hover:bg-brand-50 hover:text-brand-600"
                            >
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-800">
                                <Icon size={20} />
                              </span>
                              <span className="leading-snug">{label}</span>
                            </Link>
                          </li>
                        ))}
                        <li className="col-span-2 mt-1 border-t border-slate-100 pt-2">
                          <Link to="/services" className="block rounded-xl px-3 py-2 text-base font-semibold text-brand-600 hover:bg-brand-50">
                            View all services
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={item.to}>
                    <NavLink to={item.to} end={item.to === "/"} className={linkClass}>
                      {item.label}
                    </NavLink>
                  </li>
                )
              )}
            </ul>
          </nav>

          <span aria-hidden="true" className="mx-4 h-8 w-px bg-slate-300 xl:mx-6" />
          <a href={telLink(SITE.phoneMain)} className={callBtn}>
            <Phone size={18} /> Call Now
          </a>
        </div>

        {/* Mobile / tablet buttons */}
        {/* <div className="flex items-center gap-2 lg:hidden">
          <a href={telLink(SITE.phoneMain)} className={callBtn}>
            <Phone size={18} /> Call Now
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-800 text-white"
          >
            <Menu size={22} />
          </button>
        </div> */}
        <div className="flex items-center gap-2 lg:hidden">
  <button
    type="button"
    onClick={() => setOpen(true)}
    aria-label="Open menu"
    aria-expanded={open}
    className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-800 text-white"
  >
    <Menu size={22} />
  </button>
</div>
      </div>

      {/* ---------- Mobile / tablet menu: slides in from the LEFT ---------- */}
      <div className={`fixed inset-0 z-[70] lg:hidden ${open ? "visible" : "invisible"}`} aria-hidden={!open}>
        {/* dark overlay - tap to close */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-navy-950/60 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        />
        {/* left panel */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-y-0 left-0 flex w-[86%] max-w-[380px] flex-col bg-white shadow-2xl transition-transform duration-300 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-[62px] shrink-0 items-center justify-between border-b border-slate-200 px-4">
            <Link to="/" aria-label="Home">
              <img src={logo} alt="MortuaryServices" className="h-9 w-auto" />
            </Link>
            {/* <span className="font-display text-lg font-semibold tracking-wide text-navy-800">MENU</span> */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-navy-800 hover:bg-slate-100"
            >
              <X size={22} />
            </button>
          </div>

          <nav aria-label="Mobile menu" className="flex-1 overflow-y-auto px-4 pb-6">
            <ul>
              {NAV_LINKS.map((item) =>
                item.children ? (
                  <li key={item.to} className="border-b border-slate-200">
                    <div className="flex items-center justify-between">
                      <NavLink
                        to={item.to}
                        className={({ isActive }) => `block flex-1 py-3.5 text-base font-semibold ${isActive ? "text-brand-500" : "text-navy-800"}`}
                      >
                        {item.label}
                      </NavLink>
                      <button
                        type="button"
                        onClick={() => setMobileServices((v) => !v)}
                        aria-expanded={mobileServices}
                        aria-label="Show service list"
                        className="flex h-10 w-10 items-center justify-center text-slate-500"
                      >
                        <ChevronDown size={20} className={`transition-transform ${mobileServices ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                    <ul className={`mb-3 space-y-0.5 rounded-xl bg-slate-50 p-2 ${mobileServices ? "block" : "hidden"}`}>
                      {item.children.map(({ label, to, icon: Icon }) => (
                        <li key={to}>
                          <Link to={to} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-base font-medium text-navy-800 hover:bg-white">
                            <Icon size={20} className="shrink-0 text-brand-500" />
                            {label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.to} className="border-b border-slate-200">
                    <NavLink
                      to={item.to}
                      end={item.to === "/"}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-3.5 text-base font-semibold ${isActive ? "text-brand-500" : "text-navy-800"}`
                      }
                    >
                      {item.label}
                      <ChevronRight size={20} className="mr-2.5 text-slate-500" />
                    </NavLink>
                  </li>
                )
              )}
            </ul>

            <a href={telLink(SITE.phoneMain)} className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-brand-500 py-3 text-base font-bold text-white hover:bg-brand-600">
              <Phone size={20} /> Call Now
            </a>

            <div className="mt-5 rounded-xl bg-slate-100 p-4">
              <h3 className="font-sans text-base font-bold text-navy-800">Contact MortuaryServices</h3>
              <ul className="mt-3 space-y-3 text-base">
                <li className="flex items-start gap-3">
                  <Phone size={20} strokeWidth={1.6} className="mt-1 shrink-0 text-navy-600" />
                  <a href={telLink(SITE.phoneMain)}>{formatPhone(SITE.phoneMain)}</a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={20} strokeWidth={1.6} className="mt-1 shrink-0 text-navy-600" />
                  <a href={telLink(SITE.phoneAlt)}>{formatPhone(SITE.phoneAlt)}</a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={20} strokeWidth={1.6} className="mt-1 shrink-0 text-navy-600" />
                  <a href={`mailto:${SITE.email}`} className="break-all">{SITE.email}</a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={20} strokeWidth={1.6} className="mt-1 shrink-0 text-navy-600" />
                  <span>{SITE.address}</span>
                </li>
              </ul>
            </div>
          </nav>
        </aside>
      </div>
    </header>
  );
}













// import { useEffect, useState } from "react";
// import { Link, NavLink, useLocation } from "react-router-dom";
// import { Menu, X, Phone, ChevronDown } from "lucide-react";
// import logo from "../../assets/logo/logo.png";
// import { NAV_LINKS, SITE, formatPhone, telLink } from "../../data/site.js";

// export default function Header() {
//   const [open, setOpen] = useState(false); // mobile menu
//   const [mobileServices, setMobileServices] = useState(false);
//   const [dropdown, setDropdown] = useState(false); // desktop services dropdown
//   const [scrolled, setScrolled] = useState(false);
//   const { pathname } = useLocation();

//   // close menus when page changes
//   useEffect(() => {
//     setOpen(false);
//     setDropdown(false);
//   }, [pathname]);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 10);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   const linkClass = ({ isActive }) =>
//     `relative inline-flex items-center gap-1 py-2 text-base font-semibold transition-colors ${
//       isActive ? "text-brand-500" : "text-navy-800 hover:text-brand-500"
//     } after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:bg-brand-500 after:transition-all ${
//       isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
//     }`;

//   return (
//     <header className={`bg-white transition-shadow ${scrolled ? "shadow-lg shadow-navy-900/10" : "shadow-sm"}`}>
//       <div className="container-x flex h-[72px] items-center justify-between gap-4 sm:h-[80px] xl:h-[88px]">
//         {/* Logo - left */}
//         <Link to="/" aria-label="MortuaryServices.in home" className="shrink-0">
//           <img src={logo} alt="MortuaryServices.in" className="h-11 w-auto sm:h-12 xl:h-14" />
//         </Link>

//         {/* Menu - right (desktop, 1024px and up) */}
//         <div className="hidden items-center lg:flex">
//           <nav aria-label="Main menu">
//             <ul className="flex items-center gap-5 xl:gap-8">
//               {NAV_LINKS.map((item) =>
//                 item.children ? (
//                   <li
//                     key={item.to}
//                     className="relative"
//                     onMouseEnter={() => setDropdown(true)}
//                     onMouseLeave={() => setDropdown(false)}
//                     onFocus={() => setDropdown(true)}
//                     onBlur={(e) => {
//                       if (!e.currentTarget.contains(e.relatedTarget)) setDropdown(false);
//                     }}
//                   >
//                     {/* Clicking "Services" opens the all-services page; hovering shows the list */}
//                     <NavLink to={item.to} className={linkClass}>
//                       {item.label}
//                       <ChevronDown size={18} className={`transition-transform ${dropdown ? "rotate-180" : ""}`} />
//                     </NavLink>
//                     <div className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 ${dropdown ? "block" : "hidden"}`}>
//                       <ul className="grid w-[640px] grid-cols-2 gap-1 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl shadow-navy-900/15 xl:w-[700px]">
//                         {item.children.map(({ label, to, icon: Icon }) => (
//                           <li key={to}>
//                             <Link
//                               to={to}
//                               className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-base font-medium text-navy-800 transition-colors hover:bg-brand-50 hover:text-brand-600"
//                             >
//                               <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-800">
//                                 <Icon size={20} />
//                               </span>
//                               <span className="leading-snug">{label}</span>
//                             </Link>
//                           </li>
//                         ))}
//                         <li className="col-span-2 mt-1 border-t border-slate-100 pt-2">
//                           <Link to="/services" className="block rounded-xl px-3 py-2 text-base font-semibold text-brand-600 hover:bg-brand-50">
//                             View all services
//                           </Link>
//                         </li>
//                       </ul>
//                     </div>
//                   </li>
//                 ) : (
//                   <li key={item.to}>
//                     <NavLink to={item.to} end={item.to === "/"} className={linkClass}>
//                       {item.label}
//                     </NavLink>
//                   </li>
//                 )
//               )}
//             </ul>
//           </nav>

//           <span aria-hidden="true" className="mx-4 h-9 w-px bg-slate-300 xl:mx-6" />
//           <a
//             href={telLink(SITE.phoneMain)}
//             className="flex items-center gap-2.5 rounded-full bg-brand-500 py-2 pl-2 pr-4 text-white transition-colors hover:bg-brand-600 xl:pr-5"
//           >
//             <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-500">
//               <Phone size={22} />
//             </span>
//             <span className="leading-tight">
//               <span className="block text-base font-medium text-white/90">Call Now</span>
//               <span className="hidden text-base font-bold xl:block">{formatPhone(SITE.phoneMain)}</span>
//             </span>
//           </a>
//         </div>

//         {/* Mobile / tablet buttons */}
//         <div className="flex items-center gap-2 lg:hidden">
//           <a
//             href={telLink(SITE.phoneMain)}
//             className="flex items-center gap-2 whitespace-nowrap rounded-full bg-brand-500 px-4 py-2.5 text-base font-semibold text-white"
//           >
//             <Phone size={20} /> Call Now
//           </a>
//           <button
//             type="button"
//             onClick={() => setOpen((v) => !v)}
//             aria-label={open ? "Close menu" : "Open menu"}
//             aria-expanded={open}
//             className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-800 text-white"
//           >
//             {open ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile / tablet menu (scrolls inside if the list is long) */}
//       <div className={`max-h-[calc(100vh-130px)] overflow-y-auto border-t border-slate-200 bg-white lg:hidden ${open ? "block" : "hidden"}`}>
//         <nav aria-label="Mobile menu" className="container-x py-2">
//           <ul className="flex flex-col">
//             {NAV_LINKS.map((item) =>
//               item.children ? (
//                 <li key={item.to} className="border-b border-slate-100">
//                   <div className="flex items-center justify-between">
//                     <NavLink
//                       to={item.to}
//                       className={({ isActive }) => `block flex-1 py-3 text-lg font-semibold ${isActive ? "text-brand-500" : "text-navy-800"}`}
//                     >
//                       {item.label}
//                     </NavLink>
//                     <button
//                       type="button"
//                       onClick={() => setMobileServices((v) => !v)}
//                       aria-expanded={mobileServices}
//                       aria-label="Show service list"
//                       className="flex h-11 w-11 items-center justify-center rounded-full text-navy-800 hover:bg-slate-100"
//                     >
//                       <ChevronDown size={24} className={`transition-transform ${mobileServices ? "rotate-180" : ""}`} />
//                     </button>
//                   </div>
//                   <ul className={`mb-2 space-y-0.5 rounded-xl bg-slate-50 p-2 ${mobileServices ? "block" : "hidden"}`}>
//                     {item.children.map(({ label, to, icon: Icon }) => (
//                       <li key={to}>
//                         <Link to={to} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-base font-medium text-navy-800 hover:bg-white">
//                           <Icon size={20} className="shrink-0 text-brand-500" />
//                           {label}
//                         </Link>
//                       </li>
//                     ))}
//                   </ul>
//                 </li>
//               ) : (
//                 <li key={item.to} className="border-b border-slate-100 last:border-0">
//                   <NavLink
//                     to={item.to}
//                     end={item.to === "/"}
//                     className={({ isActive }) => `block py-3 text-lg font-semibold ${isActive ? "text-brand-500" : "text-navy-800"}`}
//                   >
//                     {item.label}
//                   </NavLink>
//                 </li>
//               )
//             )}
//           </ul>
//         </nav>
//       </div>
//     </header>
//   );
// }
