import { Link, useParams } from "react-router-dom";
import { Check, ChevronDown, Phone, ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import usePageTitle from "../hooks/usePageTitle.js";
import { SERVICES } from "../data/services.js";
import { SITE, formatPhone, telLink, whatsappLink } from "../data/site.js";
import PageBanner from "../components/common/PageBanner.jsx";
import CallToAction from "../components/common/CallToAction.jsx";
import NotFound from "./NotFound.jsx";

// One page per service: /services/<id>.  Everything comes from src/data/services.js
export default function ServiceDetails() {
  const { id } = useParams();
  const service = SERVICES.find((s) => s.id === id);
  // usePageTitle(service ? service.title : "Service not found");
    usePageTitle(service ? service.title : "Service not found", service ? service.short : undefined);

  if (!service) return <NotFound />;
  const Icon = service.icon;

  return (
    <>
      <PageBanner
        title={service.title}
        subtitle={service.short}
        crumbs={[{ label: "Services", to: "/services" }, { label: service.title }]}
      />

      <section className="section-y">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px] xl:gap-14">
          {/* ---------- main content ---------- */}
          <article className="min-w-0">
            {service.image ? (
              <img src={service.image} alt={service.title} className="aspect-[16/10] w-full rounded-2xl object-cover" />
            ) : (
              <div className="flex aspect-[16/8] w-full items-center justify-center rounded-2xl bg-navy-800">
                <Icon size={110} className="text-brand-400" strokeWidth={1.25} />
              </div>
            )}

            <div className="mt-8 space-y-4 text-lg leading-[1.8]">
              {service.intro.map((p) => <p key={p}>{p}</p>)}
            </div>

            <h2 className="mt-10 text-2xl font-semibold sm:text-3xl">What is included</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {service.points.map((p) => (
                <li key={p} className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
                  <Check size={22} className="mt-0.5 shrink-0 text-brand-500" strokeWidth={3} />
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-10 text-2xl font-semibold sm:text-3xl">When families need this</h2>
            <ul className="mt-4 list-disc space-y-2 pl-6 marker:text-brand-500">
              {service.useful.map((u) => <li key={u}>{u}</li>)}
            </ul>

            <h2 className="mt-10 text-2xl font-semibold sm:text-3xl">How it works</h2>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2">
              {service.steps.map((st, i) => (
                <li key={st.title} className="relative rounded-2xl border border-slate-200 p-5 pl-16">
                  <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 font-display font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="text-xl font-semibold">{st.title}</h3>
                  <p className="mt-1 text-slate-600">{st.text}</p>
                </li>
              ))}
            </ol>

            {service.faq?.length > 0 && (
              <>
                <h2 className="mt-10 text-2xl font-semibold sm:text-3xl">Common questions</h2>
                <div className="mt-4 space-y-3">
                  {service.faq.map((f) => (
                    <details key={f.q} className="group rounded-xl border border-slate-200 bg-white open:border-navy-800">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-navy-800 [&::-webkit-details-marker]:hidden">
                        {f.q}
                        <ChevronDown size={22} className="shrink-0 text-brand-500 transition-transform group-open:rotate-180" />
                      </summary>
                      <p className="px-5 pb-5 text-slate-600">{f.a}</p>
                    </details>
                  ))}
                </div>
              </>
            )}
          </article>

          {/* ---------- right side ---------- */}
          <aside className="space-y-6 lg:sticky lg:top-36 lg:self-start">
            <div className="rounded-2xl bg-navy-800 p-6 text-white">
  <h2 className="text-2xl font-semibold !text-white">
    Need this service now?
  </h2>
  <p className="mt-2 text-white/85">
    We are available 24 hours a day, all 7 days.
  </p>

  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
    <a
      href={telLink(SITE.phoneMain)}
      className="btn-primary w-full justify-center whitespace-nowrap px-2 text-sm sm:text-base"
    >
      <Phone size={18} /> {formatPhone(SITE.phoneMain)}
    </a>

    <a
      href={telLink(SITE.phoneAlt)}
      className="btn-primary w-full justify-center whitespace-nowrap px-2 text-sm sm:text-base"
    >
      <Phone size={18} /> {formatPhone(SITE.phoneAlt)}
    </a>
  </div>

  {/* WhatsApp button removed */}
</div>
            {/* <div className="rounded-2xl bg-navy-800 p-6 text-white">
              <h2 className="text-2xl font-semibold !text-white">Need this service now?</h2>
              <p className="mt-2 text-white/85">We are available 24 hours a day, all 7 days.</p>
              <a href={telLink(SITE.phoneMain)} className="btn-primary mt-5 w-full">
                <Phone size={20} /> {formatPhone(SITE.phoneMain)}
              </a>
              <a href={telLink(SITE.phoneAlt)} className="btn-primary mt-3 w-full">
    <Phone size={20} /> {formatPhone(SITE.phoneAlt)}
  </a>
              <a href={whatsappLink(SITE.phoneMain, `Hello, I need: ${service.title}`)} target="_blank" rel="noreferrer" className="btn-outline-light mt-3 w-full">
                <FaWhatsapp size={20} /> WhatsApp us
              </a>
            </div> */}

            <div className="rounded-2xl border border-slate-200 p-5">
              <h2 className="text-xl font-semibold">All our services</h2>
              <ul className="mt-3 space-y-1">
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <Link
                      to={`/services/${s.id}`}
                      className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 font-medium transition-colors ${
                        s.id === service.id ? "bg-brand-500 text-white" : "text-navy-800 hover:bg-brand-50 hover:text-brand-600"
                      }`}
                    >
                      {s.title}
                      <ArrowRight size={18} className="shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
