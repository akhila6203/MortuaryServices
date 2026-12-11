import { Link } from "react-router-dom";
import { Check, Phone } from "lucide-react";
import { SITE, formatPhone, telLink } from "../../data/site.js";
import SectionHeading from "../common/SectionHeading.jsx";
import imgMain from "../../assets/images/freezer-display.jpg";
import imgSmall from "../../assets/images/ambulance.jpg";

const POINTS = [
  "Open 24 hours, all 7 days of the week",
  "Hindu, Muslim and Christian arrangements",
  "Local and outstation service",
  "Clean, well maintained freezer boxes and vehicles",
];

// Used on Home (short, with "Read more") and can be reused elsewhere
export default function AboutSection({ showLink = true }) {
  return (
    <section className="section-y">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
        <div className="relative pb-10 pr-10 sm:pb-12 sm:pr-10">
        {/* <div className="relative pb-12 pr-6 sm:pr-10"> */}
          <img src={imgMain} alt="Freezer boxes ready for delivery" loading="lazy"
          //  className="aspect-[4/3] w-full rounded-2xl object-cover min-h-[450px]" 
          className="aspect-[4/3] w-full rounded-2xl object-cover min-h-[300px] sm:min-h-[450px]"
           />
          <img
            src={imgSmall}
            alt="MortuaryServices ambulance"
            loading="lazy"
           className="absolute bottom-0 right-0 aspect-square w-2/5 rounded-2xl border-8 border-white object-cover shadow-xl"
            // className="absolute bottom-0 right-0 aspect-square w-2/5 rounded-2xl border-8 border-white object-cover shadow-xl"
          />
        </div>

        <div>
          <SectionHeading
            align="left"
            title="Here for your family when it matters most"
            text="MortuaryServices is a Hyderabad based service for families who have lost a loved one. We provide funeral arrangements, dead body freezer box rental, ambulance and hearse, outstation transportation, embalming, pandit and priest, pet cremation and oxygen cylinder delivery, with respect and without delay."
          />
          <ul className="space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                  <Check size={16} strokeWidth={3} />
                </span>
                <span className="text-lg text-slate-700">{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={telLink(SITE.phoneMain)} className="btn-primary">
              <Phone size={18} /> {formatPhone(SITE.phoneMain)}
            </a>
            {showLink && <Link to="/about" className="btn-navy">More About Us</Link>}
          </div>
        </div>
      </div>
    </section>
  );
}













// import { Link } from "react-router-dom";
// import { Check, Phone } from "lucide-react";
// import { SITE, formatPhone, telLink } from "../../data/site.js";
// import SectionHeading from "../common/SectionHeading.jsx";
// import imgMain from "../../assets/images/freezer-display.jpg";
// import imgSmall from "../../assets/images/ambulance.jpg";

// const POINTS = [
//   "Open 24 hours, all 7 days of the week",
//   "Hindu, Muslim and Christian arrangements",
//   "Local and outstation service",
//   "Clean, well maintained freezer boxes and vehicles",
// ];

// // Used on Home (short, with "Read more") and can be reused elsewhere
// export default function AboutSection({ showLink = true }) {
//   return (
//     <section className="section-y">
//       <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
//         <div className="relative pb-10 pr-10 sm:pr-16">
//           <img src={imgMain} alt="Freezer boxes ready for delivery" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
//           <img
//             src={imgSmall}
//             alt="MortuaryServices ambulance"
//             loading="lazy"
//             className="absolute bottom-0 right-0 aspect-square w-2/5 rounded-2xl border-8 border-white object-cover shadow-xl"
//           />
//         </div>

//         <div>
//           <SectionHeading
//             align="left"
//             title="Here for your family when it matters most"
//             text="MortuaryServices.in is a Hyderabad based service for families who have lost a loved one. We provide Mortuary Room, Death Body Freezer Box on Rent, hearse, ambulance, last journey bus and complete undertaker packages, with respect and without delay."
//           />
//           <ul className="space-y-3">
//             {POINTS.map((p) => (
//               <li key={p} className="flex items-start gap-3">
//                 <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
//                   <Check size={16} strokeWidth={3} />
//                 </span>
//                 <span className="text-lg text-slate-700">{p}</span>
//               </li>
//             ))}
//           </ul>
//           <div className="mt-8 flex flex-wrap gap-3">
//             <a href={telLink(SITE.phoneMain)} className="btn-primary">
//               <Phone size={18} /> {formatPhone(SITE.phoneMain)}
//             </a>
//             {showLink && <Link to="/about" className="btn-navy">More About Us</Link>}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
