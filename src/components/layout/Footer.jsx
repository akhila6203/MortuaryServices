import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logoLight from "../../assets/logo/logo-light.png";
import { NAV_LINKS, SITE, formatPhone, telLink } from "../../data/site.js";
import { SERVICES } from "../../data/services.js";
import SocialIcons from "../common/SocialIcons.jsx";

// Footer text uses .footer-text / .footer-title (see index.css):
//   mobile 18px, tablet 19px, desktop 20px  - title 22 / 24 / 26px
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer-text bg-navy-950 text-white/80">
      <div className="container-x grid gap-10 py-12 md:grid-cols-2 xl:grid-cols-[1.1fr_0.8fr_1.3fr_1.2fr] xl:gap-12 xl:py-16">
        {/* About */}
        <div>
          <img src={logoLight} alt="MortuaryServices" className="h-14 w-auto" />
          <p className="mt-5 max-w-sm">
            Mortuary, freezer box, ambulance and funeral services all over Hyderabad. Local and non-local, day and night.
          </p>
          <div className="mt-6">
            <SocialIcons variant="footer" />
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="footer-title mb-5 font-semibold !text-white">Quick Links</h3>
          <ul className="space-y-3">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition-colors hover:text-brand-400">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services - each opens its own details page */}
        <div>
          <h3 className="footer-title mb-5 font-semibold !text-white">Our Services</h3>
          <ul className="space-y-3">
            {SERVICES.slice(0, 8).map((s) => (
              <li key={s.id}>
                <Link to={`/services/${s.id}`} className="transition-colors hover:text-brand-400">
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/services" className="font-semibold text-brand-400 hover:text-brand-300">
                View all services
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="footer-title mb-5 font-semibold !text-white">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <Phone size={24} className="mt-1.5 shrink-0 text-brand-400" />
              <a href={telLink(SITE.phoneMain)} className="hover:text-brand-400">{formatPhone(SITE.phoneMain)}</a>
            </li>
            <li className="flex gap-3">
  <Phone size={24} className="mt-1.5 shrink-0 text-brand-400" />
  <a href={telLink(SITE.phoneAlt)} className="hover:text-brand-400">
    {formatPhone(SITE.phoneAlt)}
  </a>
</li>
            <li className="flex gap-3">
              <Mail size={24} className="mt-1.5 shrink-0 text-brand-400" />
              <a href={`mailto:${SITE.email}`} className="break-all hover:text-brand-400">{SITE.email}</a>
            </li>
            <li className="flex gap-3">
              <MapPin size={24} className="mt-1.5 shrink-0 text-brand-400" />
              <span>{SITE.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-center sm:flex-row sm:text-left">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <p>Emergency service 24 x 7 all over Hyderabad</p>
        </div>
      </div>
    </footer>
  );
}
