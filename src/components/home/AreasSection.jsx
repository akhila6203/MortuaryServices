import { MapPin } from "lucide-react";
import { SERVICE_AREAS } from "../../data/site.js";
import SectionHeading from "../common/SectionHeading.jsx";

export default function AreasSection() {
  return (
    <section className="section-y bg-slate-50">
      <div className="container-x">
        <SectionHeading
          title="Areas we serve"
          text="We serve all over Hyderabad and Secunderabad, and we can transport to other cities and states by road."
        />
        <ul className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
          {SERVICE_AREAS.map((area) => (
            <li key={area} className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-navy-800">
              <MapPin size={14} className="text-brand-500" />
              {area}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
