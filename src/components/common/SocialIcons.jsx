import { Facebook, Instagram, Youtube, Twitter } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube, FaXTwitter } from "react-icons/fa6";
import { SITE } from "../../data/site.js";

const ITEMS = [
  { key: "facebook", label: "Facebook", Outline: Facebook, Solid: FaFacebookF },
  { key: "instagram", label: "Instagram", Outline: Instagram, Solid: FaInstagram },
  { key: "youtube", label: "YouTube", Outline: Youtube, Solid: FaYoutube },
  { key: "x", label: "X (Twitter)", Outline: Twitter, Solid: FaXTwitter },
];

// variant "top"    = thin outline (stroke) icons, no box, no circle - for the top bar
// variant "footer" = round filled icons in the footer (unchanged)
export default function SocialIcons({ variant = "top" }) {
  if (variant === "footer") {
    return (
      <ul className="flex items-center gap-2">
        {ITEMS.map(({ key, label, Solid }) => (
          <li key={key}>
            <a
              href={SITE.social[key]}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-500"
            >
              <Solid size={22} />
            </a>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="flex items-center gap-3 sm:gap-4">
      {ITEMS.map(({ key, label, Outline }) => (
        <li key={key}>
          <a
            href={SITE.social[key]}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="flex items-center justify-center text-white/85 transition-colors hover:text-brand-400"
          >
            <Outline size={19} strokeWidth={1.6} />
          </a>
        </li>
      ))}
    </ul>
  );
}










// import { FaFacebookF, FaInstagram, FaYoutube, FaXTwitter } from "react-icons/fa6";
// import { SITE } from "../../data/site.js";

// const ITEMS = [
//   { key: "facebook", label: "Facebook", Icon: FaFacebookF },
//   { key: "instagram", label: "Instagram", Icon: FaInstagram },
//   { key: "youtube", label: "YouTube", Icon: FaYoutube },
//   { key: "x", label: "X (Twitter)", Icon: FaXTwitter },
// ];

// // variant "top" = icons on the dark top bar, "footer" = round icons in the footer
// export default function SocialIcons({ variant = "top" }) {
//   const base =
//     variant === "footer"
//       ? "h-12 w-12 bg-white/10 text-white hover:bg-brand-500"
//       : "h-10 w-10 bg-white/10 text-white hover:bg-brand-500";
//   const size = variant === "footer" ? 22 : 20;
//   return (
//     <ul className="flex items-center gap-2">
//       {ITEMS.map(({ key, label, Icon }) => (
//         <li key={key}>
//           <a
//             href={SITE.social[key]}
//             target="_blank"
//             rel="noreferrer"
//             aria-label={label}
//             className={`flex items-center justify-center rounded-full transition-colors ${base}`}
//           >
//             <Icon size={size} />
//           </a>
//         </li>
//       ))}
//     </ul>
//   );
// }
