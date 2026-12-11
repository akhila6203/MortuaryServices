import { SERVICES } from "./services.js";

// ============================================================
//  SITE SETTINGS  -  change phone number / email / address here
//  only once, whole website updates automatically.
// ============================================================

export const SITE = {
  name: "MortuaryServices",
  tagline: "Dignity, care and prompt service in every difficult hour",
  email: "info@mortuaryservices.com", // <-- change to your real email
  address: "Ameerpet, Hyderabad, Telangana",
  mapEmbed: "https://www.google.com/maps?q=Ameerpet,Hyderabad&output=embed",

  // ONE phone number used everywhere (Call Now, WhatsApp, footer, contact page)
  // phoneMain: "8885550682",
  
  // Main and additional contact numbers
phoneMain: "8885550682",
phoneAlt: "8885000506",

  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
    x: "https://x.com/",
  },
};

// ---------- helpers ----------
export const formatPhone = (num) => `+91 ${num.slice(0, 5)} ${num.slice(5)}`;
export const telLink = (num) => `tel:+91${num}`;
export const whatsappLink = (num, text = "Hello, I need mortuary / freezer box service.") =>
  `https://wa.me/91${num}?text=${encodeURIComponent(text)}`;

// Header menu. "Services" opens its own page AND shows a dropdown of every service
// (the dropdown list is built automatically from src/data/services.js).
export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  {
    label: "Services",
    to: "/services",
    children: SERVICES.map((s) => ({ label: s.title, to: `/services/${s.id}`, icon: s.icon })),
  },
  { label: "Gallery", to: "/gallery" },
  { label: "Blogs", to: "/blogs" },
  { label: "Contact Us", to: "/contact" },
];

export const SERVICE_AREAS = [
  "Ameerpet", "Secunderabad", "Begumpet", "Banjara Hills", "Jubilee Hills", "Kukatpally",
  "Miyapur", "Hitech City", "Gachibowli", "Kondapur", "Mehdipatnam", "Tolichowki",
  "Dilsukhnagar", "LB Nagar", "Uppal", "Sanjeeva Reddy Nagar", "Bala Nagar", "Kompally",
];
