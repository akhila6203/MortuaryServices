import { Link } from "react-router-dom";
import { Check, Phone, ArrowRight } from "lucide-react";
import { SITE, formatPhone, telLink } from "../../data/site.js";

// Big service block for the Services page. Image left/right alternates with `reverse`.
// If a service has no photo, a navy icon panel is shown instead.
export default function ServiceRow({ service, reverse = false }) {
  const Icon = service.icon;
  const to = `/services/${service.id}`;
  return (
    <article id={service.id} className="scroll-mt-40 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <div className={reverse ? "lg:order-2" : ""}>
        {service.image ? (
          <img src={service.image} alt={service.title} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
        ) : (
          <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-navy-800">
            <Icon size={96} className="text-brand-400" strokeWidth={1.25} />
          </div>
        )}
      </div>
      <div>
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
          <Icon size={26} />
        </span>
        <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">
          <Link to={to} className="hover:text-brand-600">{service.title}</Link>
        </h2>
        <p className="mt-3 text-lg leading-relaxed text-slate-600">{service.short}</p>
        <ul className="mt-5 space-y-2.5">
          {service.points.slice(0, 4).map((p) => (
            <li key={p} className="flex items-start gap-3">
              <Check size={20} className="mt-1 shrink-0 text-brand-500" strokeWidth={3} />
              <span>{p}</span>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link to={to} className="btn-navy">
            Read more details <ArrowRight size={18} />
          </Link>
          <a href={telLink(SITE.phoneMain)} className="btn-primary">
            <Phone size={18} /> {formatPhone(SITE.phoneMain)}
          </a>
        </div>
      </div>
    </article>
  );
}
