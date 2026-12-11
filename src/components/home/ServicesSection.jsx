import { Link } from "react-router-dom";
import { SERVICES } from "../../data/services.js";
import SectionHeading from "../common/SectionHeading.jsx";
import ServiceCard from "../common/ServiceCard.jsx";

export default function ServicesSection({
  title = "Our Services",
  text = "From the first phone call to the last rites, we look after every detail so your family can be together.",
  showButton = true,
}) {
  return (
    <section className="section-y bg-slate-50">
      <div className="container-x">
        <SectionHeading title={title} text={text} />
        {/* Always 2 rows on every screen:
            mobile = 1 column x 2 cards | tablet = 2 columns x 2 rows (4 cards) | desktop = 4 columns x 2 rows (8 cards)
            The rest are on the "View All Services" page. */}
       
        {/* <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
  {SERVICES.slice(0, 4).map((service) => (
    <div key={service.id}>
      <ServiceCard service={service} />
    </div>
  ))}
</div> */}
<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:gap-6">
  {SERVICES.slice(0, 8).map((service) => (
    <div key={service.id}>
      <ServiceCard service={service} />
    </div>
  ))}
</div>
        {showButton && (
          <div className="mt-10 text-center">
            <Link to="/services" className="btn-navy">View All Services</Link>
          </div>
        )}
      </div>
    </section>
  );
}








// import { Link } from "react-router-dom";
// import { SERVICES } from "../../data/services.js";
// import SectionHeading from "../common/SectionHeading.jsx";
// import ServiceCard from "../common/ServiceCard.jsx";

// export default function ServicesSection({
//   title = "Our Services",
//   text = "From the first phone call to the last rites, we look after every detail so your family can be together.",
//   showButton = true,
// }) {
//   return (
//     <section className="section-y bg-slate-50">
//       <div className="container-x">
//         <SectionHeading title={title} text={text} />
//         <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
//           {SERVICES.map((service) => (
//             <ServiceCard key={service.id} service={service} />
//           ))}
//         </div>
//         {showButton && (
//           <div className="mt-10 text-center">
//             <Link to="/services" className="btn-navy">View All Services</Link>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }
