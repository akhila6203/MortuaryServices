import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { SITE, telLink, whatsappLink } from "../../data/site.js";

// Fixed icons on every page. Both use the one phone number from site.js
export default function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <a
        href={whatsappLink(SITE.phoneMain)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 sm:h-16 sm:w-16"
      >
        <span className="absolute inset-0 -z-10 rounded-full bg-[#25D366] animate-ring motion-reduce:hidden" />
        <FaWhatsapp size={32} />
      </a>
      <a
        href={telLink(SITE.phoneMain)}
        aria-label="Call us"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 text-white shadow-lg transition-transform hover:scale-105 sm:h-16 sm:w-16"
      >
        <span className="absolute inset-0 -z-10 rounded-full bg-brand-500 animate-ring motion-reduce:hidden" />
        <Phone size={28} />
      </a>
    </div>
  );
}
