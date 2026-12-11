import SectionHeading from "../common/SectionHeading.jsx";

const STEPS = [
  { title: "Call us", text: "Tell us your location and what you need. We answer day and night." },
  { title: "We reach you", text: "Our team arrives with the freezer box, ambulance or materials." },
  { title: "We arrange", text: "Papers guidance, pandit or priest, vehicle and ground coordination." },
  { title: "Final rites", text: "We stay with the family until the ceremony is completed." },
];

// This is a real sequence, so numbers are used
export default function ProcessSection() {
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeading title="How our service works" text="Simple and quick, so that you can stay with your family." />
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative rounded-2xl bg-slate-50 p-6 pt-10">
              <span className="absolute -top-5 left-6 flex h-11 w-11 items-center justify-center rounded-full bg-brand-500 font-display text-lg font-bold text-white">
                {i + 1}
              </span>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-slate-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
