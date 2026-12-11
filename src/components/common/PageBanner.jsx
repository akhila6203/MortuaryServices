import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

// Top banner for inner pages (About, Services, Gallery ...)
export default function PageBanner({ title, subtitle, crumbs = [] }) {
  return (
    <section className="relative overflow-hidden bg-navy-800">
      {/* <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[36px] border-brand-500/20"
      /> */}
      <div className="container-x relative py-6 sm:py-8 lg:py-10">
        <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-1 text-sm text-white/70">
          <Link to="/" className="hover:text-brand-300">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight size={14} />
              {c.to ? <Link to={c.to} className="hover:text-brand-300">{c.label}</Link> : <span className="text-white">{c.label}</span>}
            </span>
          ))}
        </nav>
        <h1 className="max-w-3xl text-3xl font-semibold !text-white sm:text-4xl lg:text-5xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-base text-white/80 sm:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}
