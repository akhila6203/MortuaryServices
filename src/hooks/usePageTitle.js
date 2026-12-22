import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const BASE = "MortuaryServices";
const DOMAIN = "https://mortuaryservices.in";
const DEFAULT_TITLE = `${BASE} | Freezer Box, Ambulance & Funeral Services in Hyderabad`;
const DEFAULT_DESC =
  "MortuaryServices - 24/7 dead body freezer box on rent, ambulance and hearse, outstation body transportation, embalming and funeral arrangements all over Hyderabad.";

// find a <meta> or <link> in <head>, create it if it is missing
function setTag(tag, attr, key, valueAttr, value) {
  let el = document.head.querySelector(`${tag}[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement(tag);
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute(valueAttr, value);
}

export default function usePageTitle(title, description) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} | ${BASE}` : DEFAULT_TITLE;
    const desc = description || DEFAULT_DESC;
    const url = DOMAIN + pathname;

    document.title = fullTitle;
    setTag("meta", "name", "description", "content", desc);
    setTag("link", "rel", "canonical", "href", url);

    // sharing tags (WhatsApp, Facebook, Google)
    setTag("meta", "property", "og:type", "content", "website");
    setTag("meta", "property", "og:site_name", "content", BASE);
    setTag("meta", "property", "og:title", "content", fullTitle);
    setTag("meta", "property", "og:description", "content", desc);
    setTag("meta", "property", "og:url", "content", url);
  }, [title, description, pathname]);
}









// import { useEffect } from "react";
// import { useLocation } from "react-router-dom";

// const BASE = "MortuaryServices";
// const DOMAIN = "https://mortuaryservices.in";

// export default function usePageTitle(title) {
//   const { pathname } = useLocation();

//   useEffect(() => {
//     document.title = title ? `${title} | ${BASE}` : `${BASE} | Freezer Box, Ambulance & Funeral Services in Hyderabad`;

//     let link = document.querySelector('link[rel="canonical"]');
//     if (!link) {
//       link = document.createElement("link");
//       link.rel = "canonical";
//       document.head.appendChild(link);
//     }
//     link.href = DOMAIN + pathname;
//   }, [title, pathname]);
// }


