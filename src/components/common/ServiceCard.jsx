// import { Link } from "react-router-dom";
// import { ArrowRight } from "lucide-react";

// // One service card (Home page grid). "Read more" opens that service's own details page.
// export default function ServiceCard({ service }) {
//   const Icon = service.icon;
//   const to = `/services/${service.id}`;
//   return (
//     <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-navy-800 hover:bg-navy-800">
//       <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy-50 text-navy-800 transition-colors group-hover:bg-brand-500 group-hover:text-white">
//         <Icon size={28} />
//       </span>
//       <h3 className="mt-5 text-xl font-semibold transition-colors group-hover:!text-white">
//         <Link to={to}>{service.title}</Link>
//       </h3>
//       <p className="mt-2 flex-1 leading-relaxed text-slate-600 transition-colors group-hover:text-white/80">{service.short}</p>
//       <Link
//         to={to}
//         className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-600 transition-colors group-hover:text-brand-300"
//       >
//         Read more <ArrowRight size={18} />
//       </Link>
//     </article>
//   );
// }



import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Home page service card with image above the content.
export default function ServiceCard({ service }) {
  const to = `/services/${service.id}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-navy-800 hover:bg-navy-800">
      {service.image ? (
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="aspect-[16/9] w-full object-cover"
        />
      ) : (
        <div className="aspect-[16/9] w-full bg-slate-100" />
      )}

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold transition-colors group-hover:!text-white">
          <Link to={to}>{service.title}</Link>
        </h3>

        <p className="mt-2 flex-1 leading-relaxed text-slate-600 transition-colors group-hover:text-white/80">
          {service.short}
        </p>

        <Link
          to={to}
          className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-600 transition-colors group-hover:text-brand-300"
        >
          Read more <ArrowRight size={18} />
        </Link>
      </div>
    </article>
  );
}
