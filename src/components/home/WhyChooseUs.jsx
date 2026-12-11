import { Clock, HeartHandshake, MapPinned, ShieldCheck } from "lucide-react";
import SectionHeading from "../common/SectionHeading.jsx";

const REASONS = [
  { icon: Clock, title: "Available 24 x 7", text: "Day or night, holiday or not, our phone is always answered." },
  { icon: MapPinned, title: "All over Hyderabad", text: "Local and non-local service, with outstation transportation by road." },
  { icon: ShieldCheck, title: "Clean and reliable", text: "Freezer boxes and vehicles are cleaned and checked before every trip." },
  { icon: HeartHandshake, title: "Respect for every faith", text: "We follow the customs of Hindu, Muslim and Christian families." },
];

export default function WhyChooseUs() {
  return (
    <section className="section-y bg-navy-800">
      <div className="container-x">
        <SectionHeading
          light
          title="Why families trust us"
          text="In a hard moment you need someone who answers the phone, arrives on time and behaves with care."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {REASONS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-white/15 bg-white/5 p-6">
              <Icon size={30} className="text-brand-400" />
              <h3 className="mt-4 text-xl font-semibold !text-white">{title}</h3>
              <p className="mt-2 text-base leading-relaxed text-white/75">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
