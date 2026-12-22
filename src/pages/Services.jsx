import usePageTitle from "../hooks/usePageTitle.js";
import { SERVICES } from "../data/services.js";
import PageBanner from "../components/common/PageBanner.jsx";
import ServiceRow from "../components/common/ServiceRow.jsx";
import CallToAction from "../components/common/CallToAction.jsx";

export default function Services() {
  // usePageTitle("Our Services");
    usePageTitle("Our Services", "All our services in Hyderabad: freezer box on rent, ambulance and hearse, outstation body transportation, embalming, funeral arrangements and more.");
  return (
    <>
      <PageBanner
        title="Our Services"
        subtitle="Funeral arrangements, freezer box, ambulance and hearse, outstation transport, embalming and more, under one roof."
        crumbs={[{ label: "Services" }]}
      />
      <section className="section-y">
        <div className="container-x space-y-16 lg:space-y-24">
          {SERVICES.map((service, i) => (
            <ServiceRow key={service.id} service={service} reverse={i % 2 === 1} />
          ))}
        </div>
      </section>
      <CallToAction />
    </>
  );
}












// import usePageTitle from "../hooks/usePageTitle.js";
// import { SERVICES } from "../data/services.js";
// import PageBanner from "../components/common/PageBanner.jsx";
// import ServiceRow from "../components/common/ServiceRow.jsx";
// import CallToAction from "../components/common/CallToAction.jsx";

// export default function Services() {
//   usePageTitle("Our Services");
//   return (
//     <>
//       <PageBanner
//         title="Our Services"
//         subtitle="Mortuary room, freezer box, hearse, bus, ambulance and complete funeral packages under one roof."
//         crumbs={[{ label: "Services" }]}
//       />
//       <section className="section-y">
//         <div className="container-x space-y-16 lg:space-y-24">
//           {SERVICES.map((service, i) => (
//             <ServiceRow key={service.id} service={service} reverse={i % 2 === 1} />
//           ))}
//         </div>
//       </section>
//       <CallToAction />
//     </>
//   );
// }
