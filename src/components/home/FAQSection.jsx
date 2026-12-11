import { ChevronDown } from "lucide-react";
import { FAQS } from "../../data/faqs.js";
import SectionHeading from "../common/SectionHeading.jsx";

export default function FAQSection() {
  return (
    <section className="section-y">
      <div className="container-x max-w-4xl">
        <SectionHeading title="Frequently asked questions" />
        <div className="space-y-3">
          {FAQS.map((item) => (
            <details key={item.q} className="group rounded-xl border border-slate-200 bg-white open:border-navy-800">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-base font-semibold text-navy-800 [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown size={20} className="shrink-0 text-brand-500 transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-slate-600">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
