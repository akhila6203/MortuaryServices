import { Link } from "react-router-dom";
import { Phone, MessageSquare } from "lucide-react";
import { SITE, formatPhone, telLink } from "../../data/site.js";

// Orange emergency banner, can be used at bottom of any page
export default function CallToAction({
  title = "Need help right now? We are available 24 x 7",
  text = "Call us anytime. Our team will reach you quickly and guide you at every step.",
}) {
  return (
    <section className="bg-brand-500">
      <div className="container-x flex flex-col items-start justify-between gap-6 py-10 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold !text-white sm:text-3xl">{title}</h2>
          <p className="mt-2 text-lg text-white/95">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={telLink(SITE.phoneMain)} className="btn bg-white text-navy-800 hover:bg-navy-800 hover:text-white">
            <Phone size={20} /> {formatPhone(SITE.phoneMain)}
          </a>
          {/* <a
            href={whatsappLink(SITE.phoneMain)}
            target="_blank"
            rel="noreferrer"
            className="btn border border-white text-white hover:bg-white hover:text-brand-600"
          >
            <FaWhatsapp size={20} /> WhatsApp
          </a> */}
          <a
            href={telLink(SITE.phoneAlt)}
            className="btn border border-white text-white hover:bg-white hover:text-brand-600"
          >
            <Phone size={20} /> {formatPhone(SITE.phoneAlt)}
          </a>
          <Link to="/contact" className="btn bg-navy-800 text-white hover:bg-navy-900">
            <MessageSquare size={20} /> Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}










// import { Link } from "react-router-dom";
// import { Phone, MessageSquare } from "lucide-react";
// import { FaWhatsapp } from "react-icons/fa6";
// import { SITE, formatPhone, telLink, whatsappLink } from "../../data/site.js";

// // Orange emergency banner, can be used at bottom of any page
// export default function CallToAction({
//   title = "Need help right now? We are available 24 x 7",
//   text = "Call us anytime. Our team will reach you quickly and guide you at every step.",
// }) {
//   return (
//     <section className="bg-brand-500">
//       <div className="container-x flex flex-col items-start justify-between gap-6 py-10 lg:flex-row lg:items-center">
//         <div className="max-w-2xl">
//           <h2 className="text-2xl font-semibold !text-white sm:text-3xl">{title}</h2>
//           <p className="mt-2 text-lg text-white/95">{text}</p>
//         </div>
//         <div className="flex flex-wrap gap-3">
//           <a href={telLink(SITE.phoneMain)} className="btn bg-white text-navy-800 hover:bg-navy-800 hover:text-white">
//             <Phone size={20} /> {formatPhone(SITE.phoneMain)}
//           </a>
//           <a
//             href={whatsappLink(SITE.phoneMain)}
//             target="_blank"
//             rel="noreferrer"
//             className="btn border border-white text-white hover:bg-white hover:text-brand-600"
//           >
//             <FaWhatsapp size={20} /> WhatsApp
//           </a>
//           <Link to="/contact" className="btn bg-navy-800 text-white hover:bg-navy-900">
//             <MessageSquare size={20} /> Contact Us
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }
