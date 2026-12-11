import { Mail, Phone, MapPin } from "lucide-react";
import { SITE, formatPhone, telLink } from "../../data/site.js";
import SocialIcons from "../common/SocialIcons.jsx";

// Slim top bar. Icons are thin outline (stroke) icons, no boxes.
// Mobile: phone + social icons | Tablet: + email | Large screens: + address
export default function TopBar() {
  return (
    <div className="bg-navy-900 text-[16px] text-white/90">
      <div className="container-x flex min-h-[38px] items-center justify-between gap-x-6 py-1">
        <ul className="flex flex-wrap items-center gap-x-6">
          <li>
            <a href={telLink(SITE.phoneMain)} className="flex items-center gap-2 font-medium hover:text-brand-300">
              <Phone size={16} strokeWidth={1.6} className="text-brand-400" />
              {/* {formatPhone(SITE.phoneMain)} */}
              {formatPhone(SITE.phoneAlt)}
            </a>
          </li>
          <li className="hidden md:block">
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-brand-300">
              <Mail size={16} strokeWidth={1.6} className="text-brand-400" />
              {SITE.email}
            </a>
          </li>
          <li className="hidden items-center gap-2 xl:flex">
            <MapPin size={16} strokeWidth={1.6} className="text-brand-400" />
            {SITE.address}
          </li>
        </ul>
        <SocialIcons variant="top" />
      </div>
    </div>
  );
}










// import { Mail, Phone, MapPin } from "lucide-react";
// import { SITE, formatPhone, telLink } from "../../data/site.js";
// import SocialIcons from "../common/SocialIcons.jsx";

// export default function TopBar() {
//   return (
//     <div className="bg-navy-900 text-base text-white/90">
//       <div className="container-x flex min-h-[48px] flex-wrap items-center justify-between gap-x-6 gap-y-1 py-1.5">
//         <ul className="flex flex-wrap items-center gap-x-6 gap-y-1">
//           <li>
//             <a href={telLink(SITE.phoneMain)} className="flex items-center gap-2 font-medium hover:text-brand-300">
//               <Phone size={22} className="text-brand-400" />
//               {formatPhone(SITE.phoneMain)}
//             </a>
//           </li>
//           <li className="hidden md:block">
//             <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-brand-300">
//               <Mail size={22} className="text-brand-400" />
//               {SITE.email}
//             </a>
//           </li>
//           <li className="hidden items-center gap-2 xl:flex">
//             <MapPin size={22} className="text-brand-400" />
//             {SITE.address}
//           </li>
//         </ul>
//         <SocialIcons variant="top" />
//       </div>
//     </div>
//   );
// }
