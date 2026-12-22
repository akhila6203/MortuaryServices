import { Link } from "react-router-dom";
import { Heart, Clock, Handshake, Sparkles, Target, Eye, Check, Phone } from "lucide-react";
import usePageTitle from "../hooks/usePageTitle.js";
import { SERVICES } from "../data/services.js";
import { SITE, formatPhone, telLink } from "../data/site.js";
import PageBanner from "../components/common/PageBanner.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import AboutSection from "../components/home/AboutSection.jsx";
import WhyChooseUs from "../components/home/WhyChooseUs.jsx";
import ProcessSection from "../components/home/ProcessSection.jsx";
import CallToAction from "../components/common/CallToAction.jsx";
import staffImg from "../assets/images/activity-mortuary-staff.jpg";
import roomImg from "../assets/images/mortuary-cabinet-3.jpg";

const VALUES = [
  { icon: Heart, title: "Dignity", text: "Every person is treated with respect, in life and after." },
  { icon: Clock, title: "Promptness", text: "We reach quickly because waiting is hard for a grieving family." },
  { icon: Handshake, title: "Honesty", text: "Clear information and fair guidance, with no pressure to buy anything extra." },
  { icon: Sparkles, title: "Cleanliness", text: "Equipment and vehicles are kept clean and in working condition." },
];

const DO_POINTS = [
  "Keep the body safe and cold in a freezer box at your home, hall or hospital",
  "Carry the body in an ambulance or hearse, locally and outstation",
  "Arrange funerals as per Hindu, Muslim and Christian customs",
  "Transport the body by road from Hyderabad to any town, city or village",
  "Arrange pandit, priest, flowers and all funeral materials",
  "Stay with the family and guide them on papers and formalities",
];

export default function About() {
  // usePageTitle("About Us");
    usePageTitle("About Us", "About MortuaryServices, Hyderabad: our team, our values and how we support families with freezer box, ambulance and funeral services, 24 hours a day.");
  return (
    <>
      <PageBanner
        title="About Us"
        subtitle="Caring support for families in Hyderabad, at any hour of the day or night."
        crumbs={[{ label: "About Us" }]}
      />
      <AboutSection showLink={false} />

      {/* ---------- Mission and Vision ---------- */}
      <section className="section-y bg-slate-50">
        <div className="container-x">
          <SectionHeading title="Our mission and vision" text="What we work for every day, and where we want to go." />
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            <div className="rounded-3xl bg-navy-800 p-7 text-white sm:p-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white">
                <Target size={30} />
              </span>
              <h3 className="mt-5 text-3xl font-semibold !text-white">Our mission</h3>
              <p className="mt-4 text-lg leading-relaxed text-white/90">
                To make the hardest day easier for a family. We take care of the freezer box, ambulance, hearse,
                embalming, pandit and priest and funeral materials, so you can spend your time with relatives
                and remember your loved one in peace.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-white/90">
                We answer every call, reach quickly and treat every family and every person with respect.
              </p>
            </div>
            <div className="rounded-3xl border-2 border-brand-500 bg-white p-7 sm:p-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white">
                <Eye size={30} />
              </span>
              <h3 className="mt-5 text-3xl font-semibold">Our vision</h3>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                To be the most trusted and caring mortuary and funeral support service in Hyderabad, known for
                honest guidance, clean facilities and a team that is there for the family at any hour.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                No family should have to run from place to place in grief. Our aim is that one phone call is enough.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- What we do ---------- */}
      <section className="section-y">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          <div className="relative pb-10 pl-0 sm:pl-10 lg:order-1">
            <img src={staffImg} alt="Our staff handling a storage cabinet" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
            <img
              src={roomImg}
              alt="Storage cabinets"
              loading="lazy"
              className="absolute bottom-0 left-0 aspect-[3/4] w-1/3 rounded-2xl border-8 border-white object-cover shadow-xl sm:w-[28%]"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              title="What we do"
              text="We look after the practical side of a death, so the family can look after each other. Our services cover the whole journey, from the first phone call to the final rites."
            />
            <ul className="space-y-3.5">
              {DO_POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                    <Check size={16} strokeWidth={3} />
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 leading-relaxed text-slate-600">
              Our team works 24 hours a day, all 7 days of the week, all over Hyderabad and Secunderabad. For families
              who wish to perform the rites in their native place, we also take the body by road to other cities and states.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={telLink(SITE.phoneMain)} className="btn-primary">
                <Phone size={20} /> {formatPhone(SITE.phoneMain)}
              </a>
              <Link to="/services" className="btn-navy">All Services</Link>
            </div>
          </div>
        </div>

        {/* quick service chips linking to each service page */}
        <div className="container-x mt-12">
          <ul className="flex flex-wrap justify-center gap-3">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <Link
                  to={`/services/${s.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 font-medium text-navy-800 transition-colors hover:border-brand-500 hover:text-brand-600"
                >
                  <s.icon size={20} className="text-brand-500" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y bg-slate-50">
        <div className="container-x">
          <SectionHeading title="What we stand for" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-800">
                  <Icon size={26} />
                </span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <ProcessSection />
      <CallToAction />
    </>
  );
}










// import { Link } from "react-router-dom";
// import { Heart, Clock, Handshake, Sparkles, Target, Eye, Check, Phone } from "lucide-react";
// import usePageTitle from "../hooks/usePageTitle.js";
// import { SERVICES } from "../data/services.js";
// import { SITE, formatPhone, telLink } from "../data/site.js";
// import PageBanner from "../components/common/PageBanner.jsx";
// import SectionHeading from "../components/common/SectionHeading.jsx";
// import AboutSection from "../components/home/AboutSection.jsx";
// import WhyChooseUs from "../components/home/WhyChooseUs.jsx";
// import ProcessSection from "../components/home/ProcessSection.jsx";
// import CallToAction from "../components/common/CallToAction.jsx";
// import staffImg from "../assets/images/activity-mortuary-staff.jpg";
// import roomImg from "../assets/images/mortuary-cabinet-3.jpg";

// const VALUES = [
//   { icon: Heart, title: "Dignity", text: "Every person is treated with respect, in life and after." },
//   { icon: Clock, title: "Promptness", text: "We reach quickly because waiting is hard for a grieving family." },
//   { icon: Handshake, title: "Honesty", text: "Clear information and fair guidance, with no pressure to buy anything extra." },
//   { icon: Sparkles, title: "Cleanliness", text: "Equipment and vehicles are kept clean and in working condition." },
// ];

// const DO_POINTS = [
//   "Keep the body safe and cold in our mortuary room or a freezer box at your home",
//   "Carry the body in a hearse or ambulance, and relatives in a last journey bus",
//   "Arrange complete undertaker packages as per Hindu, Muslim and Christian customs",
//   "Transport the body by road from Hyderabad to any town, city or village",
//   "Arrange pandit, priest, flowers and all funeral materials",
//   "Stay with the family and guide them on papers and formalities",
// ];

// export default function About() {
//   usePageTitle("About Us");
//   return (
//     <>
//       <PageBanner
//         title="About Us"
//         subtitle="Caring support for families in Hyderabad, at any hour of the day or night."
//         crumbs={[{ label: "About Us" }]}
//       />
//       <AboutSection showLink={false} />

//       {/* ---------- Mission and Vision ---------- */}
//       <section className="section-y bg-slate-50">
//         <div className="container-x">
//           <SectionHeading title="Our mission and vision" text="What we work for every day, and where we want to go." />
//           <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
//             <div className="rounded-3xl bg-navy-800 p-7 text-white sm:p-10">
//               <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white">
//                 <Target size={30} />
//               </span>
//               <h3 className="mt-5 text-3xl font-semibold !text-white">Our mission</h3>
//               <p className="mt-4 text-lg leading-relaxed text-white/90">
//                 To make the hardest day easier for a family. We take care of the mortuary room, freezer box, hearse,
//                 ambulance, last journey bus, embalming and funeral materials, so you can spend your time with relatives
//                 and remember your loved one in peace.
//               </p>
//               <p className="mt-4 text-lg leading-relaxed text-white/90">
//                 We answer every call, reach quickly and treat every family and every person with respect.
//               </p>
//             </div>
//             <div className="rounded-3xl border-2 border-brand-500 bg-white p-7 sm:p-10">
//               <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white">
//                 <Eye size={30} />
//               </span>
//               <h3 className="mt-5 text-3xl font-semibold">Our vision</h3>
//               <p className="mt-4 text-lg leading-relaxed text-slate-700">
//                 To be the most trusted and caring mortuary and funeral support service in Hyderabad, known for
//                 honest guidance, clean facilities and a team that is there for the family at any hour.
//               </p>
//               <p className="mt-4 text-lg leading-relaxed text-slate-700">
//                 No family should have to run from place to place in grief. Our aim is that one phone call is enough.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ---------- What we do ---------- */}
//       <section className="section-y">
//         <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
//           <div className="relative pb-10 pl-0 sm:pl-10 lg:order-1">
//             <img src={staffImg} alt="Our staff at the mortuary room" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
//             <img
//               src={roomImg}
//               alt="Mortuary room cabinets"
//               loading="lazy"
//               className="absolute bottom-0 left-0 aspect-[3/4] w-1/3 rounded-2xl border-8 border-white object-cover shadow-xl sm:w-[28%]"
//             />
//           </div>
//           <div>
//             <SectionHeading
//               align="left"
//               title="What we do"
//               text="We look after the practical side of a death, so the family can look after each other. Our services cover the whole journey, from the first phone call to the final rites."
//             />
//             <ul className="space-y-3.5">
//               {DO_POINTS.map((p) => (
//                 <li key={p} className="flex items-start gap-3">
//                   <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
//                     <Check size={16} strokeWidth={3} />
//                   </span>
//                   <span>{p}</span>
//                 </li>
//               ))}
//             </ul>
//             <p className="mt-6 leading-relaxed text-slate-600">
//               Our team works 24 hours a day, all 7 days of the week, all over Hyderabad and Secunderabad. For families
//               who wish to perform the rites in their native place, we also take the body by road to other cities and states.
//             </p>
//             <div className="mt-7 flex flex-wrap gap-3">
//               <a href={telLink(SITE.phoneMain)} className="btn-primary">
//                 <Phone size={20} /> {formatPhone(SITE.phoneMain)}
//               </a>
//               <Link to="/services" className="btn-navy">All Services</Link>
//             </div>
//           </div>
//         </div>

//         {/* quick service chips linking to each service page */}
//         <div className="container-x mt-12">
//           <ul className="flex flex-wrap justify-center gap-3">
//             {SERVICES.map((s) => (
//               <li key={s.id}>
//                 <Link
//                   to={`/services/${s.id}`}
//                   className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 font-medium text-navy-800 transition-colors hover:border-brand-500 hover:text-brand-600"
//                 >
//                   <s.icon size={20} className="text-brand-500" />
//                   {s.title}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </section>

//       <section className="section-y bg-slate-50">
//         <div className="container-x">
//           <SectionHeading title="What we stand for" />
//           <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//             {VALUES.map(({ icon: Icon, title, text }) => (
//               <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
//                 <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-800">
//                   <Icon size={26} />
//                 </span>
//                 <h3 className="mt-4 text-xl font-semibold">{title}</h3>
//                 <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <WhyChooseUs />
//       <ProcessSection />
//       <CallToAction />
//     </>
//   );
// }
